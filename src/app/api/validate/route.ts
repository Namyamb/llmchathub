import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { ProviderRegistry } from '@/lib/providers';

const requestSchema = z.object({
  providerId: z.string().min(1),
  apiKey: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { providerId, apiKey } = requestSchema.parse(body);

    const isValid = await ProviderRegistry.validateApiKey(providerId, apiKey);

    return NextResponse.json({ 
      valid: isValid,
      providerId 
    });
  } catch (error) {
    console.error('API key validation error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request format', details: error.issues },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to validate API key' },
      { status: 500 }
    );
  }
}
