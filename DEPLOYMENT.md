# Deployment Guide

## Quick Start (Local Development)

Since you requested not to run dev servers, here's how to test the built application:

```bash
# Build the application
npm run build

# The build output is in .next/ directory
# To test locally, you would normally run:
# npm start
```

## Vercel Deployment (Recommended)

Vercel is the easiest way to deploy this Next.js application:

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Follow the prompts and add environment variables when asked

### Option 2: Deploy via GitHub

1. Push your code to GitHub:
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variables:
   - `RUNWAY_API_KEY` (optional, uses mock if not provided)
   - `NEXTAUTH_SECRET` (generate with: `openssl rand -base64 32`)
   - `NEXTAUTH_URL` (your deployment URL)
   - `GOOGLE_CLIENT_ID` (optional, for Google OAuth)
   - `GOOGLE_CLIENT_SECRET` (optional, for Google OAuth)
6. Click "Deploy"

## Environment Variables

### Required for Production
- `NEXTAUTH_SECRET`: Secret key for NextAuth.js
- `NEXTAUTH_URL`: Your production URL (e.g., https://your-app.vercel.app)

### Optional
- `RUNWAY_API_KEY`: API key for Runway ML (uses mock videos if not provided)
- `GOOGLE_CLIENT_ID`: For Google OAuth authentication
- `GOOGLE_CLIENT_SECRET`: For Google OAuth authentication
- `MONGODB_URI`: For persistent video storage (currently uses mock data)

## Other Deployment Platforms

### Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build and deploy:
```bash
npm run build
netlify deploy --prod
```

### Railway

1. Install Railway CLI:
```bash
npm install -g @railway/cli
```

2. Login and deploy:
```bash
railway login
railway init
railway up
```

### AWS Amplify

1. Install Amplify CLI:
```bash
npm install -g @aws-amplify/cli
```

2. Initialize and deploy:
```bash
amplify init
amplify add hosting
amplify publish
```

### Docker Deployment

Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT 3000

CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t video-ai .
docker run -p 3000:3000 video-ai
```

## Post-Deployment Checklist

- [ ] Verify all pages load correctly
- [ ] Test video generation functionality
- [ ] Check image upload works
- [ ] Verify download functionality
- [ ] Test responsive design on mobile
- [ ] Check gallery page loads
- [ ] Verify environment variables are set
- [ ] Test error handling
- [ ] Check performance metrics
- [ ] Set up monitoring (optional)

## Performance Optimization

### Image Optimization
- Images are automatically optimized by Next.js
- Configure `next.config.mjs` for additional image domains if needed

### Caching
- Static pages are cached by default
- API routes can be cached with appropriate headers

### CDN
- Vercel automatically uses their global CDN
- For other platforms, consider using Cloudflare or AWS CloudFront

## Monitoring and Analytics

### Vercel Analytics
Add to your project:
```bash
npm install @vercel/analytics
```

Update `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

## Troubleshooting

### Build Fails
- Check Node.js version (requires 18+)
- Clear `.next` folder and rebuild
- Verify all dependencies are installed

### API Routes Not Working
- Check environment variables are set
- Verify API endpoints in production logs
- Test with mock data first

### Images Not Loading
- Check `next.config.mjs` remote patterns
- Verify image URLs are accessible
- Check CORS settings if using external images

## Support

For deployment issues:
- Check [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- Visit [Vercel Documentation](https://vercel.com/docs)
- Open an issue on GitHub
