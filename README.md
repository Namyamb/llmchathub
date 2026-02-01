# LLM Chat Interface

A modern, feature-rich chat interface that allows you to interact with AI models from 15+ leading providers through a single unified interface.

## ✨ Features

- **🌐 Multi-Provider Support**: Connect with OpenAI, Anthropic, Google, Groq, and many more providers
- **⚡ Real-time Streaming**: Watch AI responses appear in real-time with Server-Sent Events
- **🔒 Secure & Private**: API keys stored only in your browser session, no data on our servers
- **📊 Usage Analytics**: Track your API consumption and costs across all providers
- **🎨 Modern UI**: Beautiful, responsive interface built with Tailwind CSS and Radix UI
- **🔧 Easy Configuration**: Simple setup process with provider-specific model selection

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd llm-chat-interface
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) with your browser

## 🏗️ Project Structure

```
src/
├── app/                 # Next.js app router
│   ├── api/             # API routes for chat, models, validation
│   ├── (dashboard)/     # Dashboard layout
│   └── page.tsx         # Landing page
├── components/          # React components
│   ├── chat/           # Chat-related components
│   ├── providers/      # Provider selection components
│   ├── settings/       # Settings components
│   ├── usage/          # Usage tracking components
│   └── ui/             # Reusable UI components
├── lib/                # Utilities and configurations
│   ├── hooks/          # Custom React hooks
│   ├── providers/      # AI provider configurations
│   ├── store/          # Zustand state management
│   └── utils.ts        # Utility functions
└── types/              # TypeScript type definitions
```

## 📦 Build & Deploy

### Build for Production

```bash
npm run build
npm start
```

### Deployment Options

#### 🚀 Deploy on Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com/new)
3. Vercel will automatically detect the Next.js framework and deploy

#### 🐳 Deploy with Docker

```bash
# Build the Docker image
docker build -t llm-chat-interface .

# Run the container
docker run -p 3000:3000 llm-chat-interface
```

#### ☁️ Deploy on Other Platforms

- **Netlify**: Connect your Git repository and use the Next.js build preset
- **Railway**: Deploy with the `npm run build` and `npm start` commands
- **DigitalOcean App Platform**: Use the Next.js template
- **AWS Amplify**: Connect your repository and use the default build settings

## 🔧 Environment Variables

Create a `.env.local` file for local development:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 📚 Supported Providers

- OpenAI (GPT-3.5, GPT-4, etc.)
- Anthropic (Claude)
- Google (Gemini)
- Groq
- SambaNova
- Together AI
- Cerebras
- Mistral
- Cohere
- DeepSeek
- OpenRouter
- HuggingFace
- GitHub Models
- Fireworks AI
- Cloudflare AI
- Anannas AI

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions, please open an issue on the GitHub repository.
