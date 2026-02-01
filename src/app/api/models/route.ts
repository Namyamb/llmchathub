import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { ProviderRegistry } from '@/lib/providers';
import { ModelRequest, ModelResponse } from '@/types';

const requestSchema = z.object({
  providerId: z.string().min(1),
  apiKey: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { providerId, apiKey } = body;

    const validation = requestSchema.safeParse({ providerId, apiKey });
    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request body' },
        { status: 400 }
      );
    }

    const models = await ProviderRegistry.getModels(providerId, apiKey);
    return NextResponse.json({ models });
  } catch (error) {
    console.error('Error fetching models:', error);
    
    if (error instanceof Error) {
      if (error.message.includes('401') || error.message.includes('403')) {
        return NextResponse.json(
          { error: 'Invalid API key or insufficient permissions' },
          { status: 401 }
        );
      }
      
      if (error.message.includes('429')) {
        return NextResponse.json(
          { error: 'Rate limit exceeded. Please try again later.' },
          { status: 429 }
        );
      }
    }

    return NextResponse.json(
      { error: 'Failed to fetch models' },
      { status: 500 }
    );
  }
}
