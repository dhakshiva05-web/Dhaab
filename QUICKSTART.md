# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Set Up Environment (Optional)
Copy the `.env.local` file and add your API keys:
```bash
# The app works with mock data by default
# Add real API keys only if you want real AI video generation
```

### Step 3: Build the Application
```bash
npm run build
```

## 📁 What You Get

### Pages
- **Home** (`/`) - Landing page with features
- **Generate** (`/generate`) - Create AI videos
- **Gallery** (`/gallery`) - Browse trending videos

### Features
✅ Text-to-video generation  
✅ Image upload support  
✅ Multiple video styles  
✅ Adjustable duration  
✅ 3 video variations per prompt  
✅ Download individual or batch ZIP  
✅ Responsive design  

## 🎨 How to Use

### Generate Your First Video

1. Navigate to `/generate` page
2. Enter a prompt: *"A serene mountain landscape at sunset"*
3. Upload images (optional)
4. Select style: **Cinematic**
5. Choose duration: **5 seconds**
6. Click **Generate Videos**
7. Wait for AI to create 3 variations
8. Preview and download your favorites

### Example Prompts

**Cinematic:**
- "A serene mountain landscape at sunset with golden hour lighting"
- "Futuristic city skyline with neon lights at night"
- "Ocean waves crashing on a rocky shore in slow motion"

**Cartoon:**
- "Animated cartoon characters dancing in a colorful world"
- "Cute animals having a tea party in a magical forest"
- "Superhero flying through the clouds with cape flowing"

**Explainer:**
- "Modern tech product showcase with sleek transitions"
- "Step-by-step cooking tutorial with ingredients"
- "How-to guide for using a mobile app interface"

**Realistic:**
- "Realistic nature documentary style wildlife footage"
- "Professional business meeting in modern office"
- "Street photography in a bustling city market"

**Abstract:**
- "Abstract geometric patterns morphing and flowing"
- "Colorful paint splashes in slow motion"
- "Particle effects creating mesmerizing patterns"

## 🔧 Configuration

### Mock API (Default)
The app uses sample videos by default. No API key needed!

### Real AI API (Optional)
To use Runway ML API:
1. Sign up at [runwayml.com](https://runwayml.com)
2. Get your API key
3. Add to `.env.local`:
   ```
   RUNWAY_API_KEY=your_api_key_here
   ```

### Google OAuth (Optional)
To enable Google sign-in:
1. Create project in [Google Cloud Console](https://console.cloud.google.com)
2. Enable Google+ API
3. Create OAuth credentials
4. Add to `.env.local`:
   ```
   GOOGLE_CLIENT_ID=your_client_id
   GOOGLE_CLIENT_SECRET=your_client_secret
   ```

## 📦 Project Structure

```
/vercel/sandbox/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── generate/          # Video generation page
│   ├── gallery/           # Gallery page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/            # React components
│   ├── Header.tsx
│   ├── InputForm.tsx
│   ├── VideoGrid.tsx
│   └── ProgressIndicator.tsx
├── lib/                   # Utilities
│   └── api-client.ts      # API client with mock
├── types/                 # TypeScript types
│   └── index.ts
└── public/                # Static assets
```

## 🚢 Deploy to Vercel

### Option 1: One-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Option 2: CLI Deploy
```bash
npm install -g vercel
vercel login
vercel
```

### Option 3: GitHub Integration
1. Push to GitHub
2. Import in Vercel
3. Deploy automatically

## 🎯 Key Features Explained

### Multiple Variations
Each prompt generates 3 different video versions, giving you options to choose from.

### Style Selection
- **Cinematic**: Professional, movie-like quality
- **Cartoon**: Animated, playful style
- **Explainer**: Clear, educational format
- **Realistic**: Natural, documentary style
- **Abstract**: Artistic, creative patterns

### Duration Control
Choose video length from 3 to 15 seconds using the slider.

### Batch Download
Download all generated videos as a single ZIP file for easy sharing.

## 💡 Tips for Best Results

1. **Be Specific**: Detailed prompts produce better videos
   - ❌ "A mountain"
   - ✅ "A snow-capped mountain at sunset with golden light"

2. **Use Quality Images**: Higher resolution images = better videos
   - Recommended: 1920x1080 or higher
   - Format: JPG, PNG, GIF

3. **Match Style to Content**: Choose appropriate style
   - Nature scenes → Cinematic or Realistic
   - Fun content → Cartoon
   - Tutorials → Explainer
   - Art projects → Abstract

4. **Start Short**: Begin with 3-5 second videos
   - Faster generation
   - Easier to preview
   - Better for testing

## 🐛 Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Images Not Uploading
- Check file size (max 10MB recommended)
- Use supported formats: JPG, PNG, GIF
- Try fewer images at once

### Videos Not Generating
- Check internet connection
- Verify API key if using real API
- Try with mock API first (default)

### Page Not Loading
- Clear browser cache
- Check console for errors
- Verify build was successful

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)

## 🤝 Need Help?

- Check `README.md` for detailed documentation
- Review `DEPLOYMENT.md` for deployment help
- See `PROJECT_SUMMARY.md` for technical details
- Open an issue on GitHub

## 📝 License

MIT License - Free to use for personal and commercial projects

---

**Ready to create amazing videos? Start now!** 🎬✨
