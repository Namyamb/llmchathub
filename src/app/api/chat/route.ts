import { NextRequest } from 'next/server';
import OpenAI from 'openai';
import { getProviderById } from '@/lib/providers';
import { ChatRequest } from '@/types';
import { z } from 'zod';

const requestSchema = z.object({
  providerId: z.string().min(1),
  apiKey: z.string().min(1),
  model: z.string().min(1),
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant', 'system']),
    content: z.string(),
  })).min(1),
  settings: z.object({
    temperature: z.number().min(0).max(2).optional(),
    maxTokens: z.number().min(1).max(32000).optional(),
    topP: z.number().min(0).max(1).optional(),
  }).optional(),
});

export async function POST(request: NextRequest) {
  try {
    console.log('Chat API called');
    const body = await request.json();
    console.log('Request body:', { ...body, apiKey: body.apiKey ? '[REDACTED]' : 'MISSING' });
    
    const validatedData = requestSchema.parse(body);
    const { providerId, apiKey, model, messages, settings } = validatedData;

    console.log('Validated data:', { providerId, model, messageCount: messages.length, hasApiKey: !!apiKey });

    const provider = getProviderById(providerId);
    if (!provider) {
      console.error('Provider not found:', providerId);
      return new Response(JSON.stringify({ error: 'Invalid provider' }), { 
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    console.log('Provider found:', provider.displayName);

    // Build headers based on provider auth type
    let headers: Record<string, string> = {};
    
    if (provider.authType === 'bearer') {
      headers['Authorization'] = `Bearer ${apiKey}`;
    } else if (provider.authType === 'custom' && provider.authHeader) {
      headers[provider.authHeader] = apiKey;
    }

    console.log('Headers built:', Object.keys(headers));

    // Initialize OpenAI client with custom baseURL
    const client = new OpenAI({
      apiKey: apiKey,
      baseURL: provider.baseURL,
      defaultHeaders: Object.keys(headers).length > 0 ? headers : undefined,
      dangerouslyAllowBrowser: false,
    });

    console.log('OpenAI client initialized with baseURL:', provider.baseURL);

    // Prepare messages for different providers
    const formattedMessages = formatMessagesForProvider(messages, provider);
    console.log('Messages formatted for provider:', provider.id);

    // Stream chat completion
    console.log('Starting chat completion...');
    const stream = await client.chat.completions.create({
      model: model,
      messages: formattedMessages,
      stream: true,
      temperature: settings?.temperature ?? 0.7,
      max_tokens: settings?.maxTokens ?? 1024,
      top_p: settings?.topP,
    });

    console.log('Stream created successfully');

    // Convert to ReadableStream for SSE
    const encoder = new TextEncoder();
    let totalInputTokens = 0;
    let totalOutputTokens = 0;
    
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = chunk.choices?.[0]?.delta?.content || '';
            const usage = chunk.usage;
            
            // Track token usage if available
            if (usage) {
              totalInputTokens += usage.prompt_tokens || 0;
              totalOutputTokens += usage.completion_tokens || 0;
            }
            
            if (text) {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text, usage })}\n\n`));
            }
          }
          
          // Send final usage data
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ 
            done: true,
            totalInputTokens,
            totalOutputTokens,
            totalTokens: totalInputTokens + totalOutputTokens
          })}\n\n`));
          
          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
        } catch (error) {
          console.error('Streaming error:', error);
          const errorMessage = error instanceof Error ? error.message : 'Streaming failed';
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: errorMessage })}\n\n`));
          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  } catch (error: any) {
    console.error('Chat error:', error);
    
    let errorMessage = 'Chat request failed';
    if (error instanceof z.ZodError) {
      errorMessage = `Invalid request format: ${error.issues.map(i => i.message).join(', ')}`;
    } else if (error instanceof Error) {
      errorMessage = error.message;
    }
    
    const encoder = new TextEncoder();
    const errorStream = new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ error: errorMessage })}\n\n`));
        controller.enqueue(encoder.encode('data: [DONE]\n\n'));
        controller.close();
      },
    });

    return new Response(errorStream, {
      status: 500,
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  }
}

function formatMessagesForProvider(messages: any[], provider: any): any[] {
  // For most providers, the OpenAI format works
  if (provider.isOpenAICompatible) {
    return messages;
  }

  // Provider-specific formatting
  switch (provider.id) {
    case 'anthropic':
      // Anthropic requires system message to be separate
      const systemMessage = messages.find(m => m.role === 'system');
      const userMessages = messages.filter(m => m.role !== 'system');
      
      if (systemMessage) {
        return [
          { role: 'user', content: systemMessage.content + '\n\n' + userMessages.map(m => m.content).join('\n\n') }
        ];
      }
      return userMessages;

    case 'google':
      // Google Gemini format
      return messages.map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }));

    default:
      return messages;
  }
}
