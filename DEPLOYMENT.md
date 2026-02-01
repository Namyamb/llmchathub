# 🚀 Deployment Guide

This guide will help you deploy the LLM Chat Interface to various platforms.

## 📋 Prerequisites

- Node.js 18+ installed
- Git repository with your code
- API keys for the AI providers you want to use

## 🏗️ Build the Application

First, ensure the application builds successfully:

```bash
npm install
npm run build
```

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

**Easiest and fastest deployment option**

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com/new)
   - Import your GitHub repository
   - Vercel will auto-detect Next.js and deploy
   - Your app will be live at `https://your-app.vercel.app`

3. **Environment Variables** (Optional)
   - Add `NEXT_PUBLIC_APP_URL` in Vercel dashboard
   - Set it to your deployed URL

### Option 2: Docker Deployment

**For containerized environments**

1. **Build Docker Image**
   ```bash
   docker build -t llm-chat-interface .
   ```

2. **Run Container**
   ```bash
   docker run -p 3000:3000 llm-chat-interface
   ```

3. **Deploy to Cloud**
   - **Docker Hub**: `docker push your-username/llm-chat-interface`
   - **AWS ECS**: Use the built image
   - **Google Cloud Run**: Deploy the container
   - **Azure Container Instances**: Deploy the container

### Option 3: Railway

**Simple deployment with Railway**

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

2. **Login and Deploy**
   ```bash
   railway login
   railway init
   railway up
   ```

3. **Configure Environment**
   - Set `NODE_ENV=production`
   - Add any required environment variables

### Option 4: Netlify

**Static site with serverless functions**

1. **Connect Repository**
   - Go to [netlify.com](https://netlify.com)
   - Connect your GitHub repository

2. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: 18

3. **Environment Variables**
   - Add `NEXT_PUBLIC_APP_URL` in Netlify dashboard

### Option 5: DigitalOcean App Platform

**Managed hosting solution**

1. **Create App**
   - Go to DigitalOcean App Platform
   - Connect your repository
   - Choose "Next.js" template

2. **Configure Build**
   - Build command: `npm run build`
   - Run command: `npm start`
   - HTTP Port: 3000

### Option 6: AWS Amplify

**AWS hosting solution**

1. **Connect Repository**
   - Go to AWS Amplify Console
   - Connect your GitHub repository

2. **Build Settings**
   - Build command: `npm run build`
   - Base directory: `/`
   - Start command: `npm start`

## 🔧 Environment Variables

Create these environment variables for your deployment:

```env
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## 📊 Monitoring and Analytics

After deployment, monitor:

- **Performance**: Check load times and responsiveness
- **API Usage**: Monitor your AI provider API usage
- **Error Logs**: Check for any runtime errors
- **User Analytics**: Track user engagement (optional)

## 🔒 Security Considerations

- API keys are stored in browser sessions (client-side)
- No sensitive data is stored on servers
- Consider rate limiting for production use
- Monitor for unusual API usage patterns

## 🚀 Quick Deploy Script

Use the included deployment script for easy deployment:

```bash
chmod +x deploy.sh
./deploy.sh
```

This script will:
- Check prerequisites
- Install dependencies
- Build the application
- Offer deployment options

## 🆘 Troubleshooting

### Build Issues
- Ensure Node.js 18+ is installed
- Clear node_modules: `rm -rf node_modules && npm install`
- Check for any TypeScript errors

### Deployment Issues
- Verify environment variables are set
- Check build logs for specific errors
- Ensure API routes are properly configured

### Runtime Issues
- Check browser console for client-side errors
- Verify API keys are valid
- Check network requests in browser dev tools

## 📞 Support

If you encounter deployment issues:

1. Check the logs of your deployment platform
2. Verify all environment variables are set
3. Ensure the build completes successfully locally
4. Check the browser console for client-side errors

For additional support, open an issue on the GitHub repository.
