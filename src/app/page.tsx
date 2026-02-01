'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquare, Zap, Shield, Globe, ArrowRight, Github, ExternalLink } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <MessageSquare className="h-12 w-12 text-blue-600 mr-3" />
            <h1 className="text-4xl font-bold text-gray-900">
              LLM Chat Hub
            </h1>
          </div>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Chat with AI models from 15+ leading providers. Free tiers available. 
            Real-time streaming responses. Production-ready interface.
          </p>
          <div className="flex items-center justify-center space-x-4">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link href="/chat">
                Start Chatting
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </a>
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Globe className="h-5 w-5 text-blue-600" />
                <span>15+ Providers</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Access models from OpenAI, Anthropic, Google, Groq, and many more providers 
                through a single unified interface.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-blue-600" />
                <span>Real-time Streaming</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Experience instant responses with Server-Sent Events streaming. 
                Watch AI responses appear in real-time.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <span>Secure & Private</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                API keys stored only in your browser session. Requests proxied through 
                secure API routes. No data stored on our servers.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Supported Providers */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Supported Providers
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              'OpenAI', 'Anthropic', 'Google', 'Groq', 'SambaNova', 'Together AI',
              'Cerebras', 'Mistral', 'Cohere', 'DeepSeek', 'OpenRouter', 'HuggingFace',
              'GitHub Models', 'Fireworks AI', 'Cloudflare AI', 'Anannas AI'
            ].map((provider) => (
              <Card key={provider} className="text-center hover:shadow-md transition-shadow">
                <CardContent className="py-4">
                  <div className="font-medium text-sm">{provider}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="bg-blue-600 text-white border-none">
            <CardContent className="py-8">
              <h3 className="text-2xl font-bold mb-4">
                Ready to start chatting with AI?
              </h3>
              <p className="mb-6 text-blue-100">
                Get started in seconds. Most providers offer free tiers for testing.
              </p>
              <Button asChild size="lg" variant="secondary">
                <Link href="/chat">
                  Start Chatting Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
