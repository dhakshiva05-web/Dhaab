# VideoAI - AI-Powered Video Generation Platform

A full-stack Next.js application that generates multiple short videos based on user text prompts and uploaded images using AI.

## Features

### Core Features
- **Text-to-Video Generation**: Enter a creative prompt and generate multiple video variations
- **Image Upload**: Upload one or multiple images to personalize your videos
- **Multiple Styles**: Choose from cinematic, cartoon, explainer, realistic, and abstract styles
- **Adjustable Duration**: Select video length from 3 to 15 seconds
- **Multiple Variations**: Generate 3-5 different video versions from a single prompt
- **Progress Tracking**: Real-time progress indicators during video generation
- **Video Grid Display**: Preview all generated videos in a responsive grid layout
- **Download Options**: Download individual videos or batch export as ZIP
- **Trending Gallery**: Browse and explore videos created by the community

### Technical Features
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for modern, responsive design
- **Server-Side API Routes** for video generation
- **NextAuth.js** for authentication (Google OAuth ready)
- **Mock API** with fallback for demo purposes
- **Responsive Design** works on all devices

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js (Google Provider)
- **File Handling**: File-saver, JSZip
- **API Integration**: Axios, Runway ML API (configurable)

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-video-generator
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
# API Keys
RUNWAY_API_KEY=your_runway_api_key_here
NEXTAUTH_SECRET=your_nextauth_secret_here
NEXTAUTH_URL=http://localhost:3000

# Google OAuth (optional)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# MongoDB (optional)
MONGODB_URI=your_mongodb_connection_string
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
/vercel/sandbox/
├── app/
│   ├── api/
│   │   ├── generate-videos/route.ts  # Video generation endpoint
│   │   ├── videos/route.ts           # Fetch user videos
│   │   └── auth/[...nextauth]/route.ts # Authentication
│   ├── generate/page.tsx             # Video generation page
│   ├── gallery/page.tsx              # Trending videos gallery
│   ├── layout.tsx                    # Root layout
│   ├── page.tsx                      # Landing page
│   └── globals.css                   # Global styles
├── components/
│   ├── Header.tsx                    # Navigation header
│   ├── InputForm.tsx                 # Video generation form
│   ├── VideoGrid.tsx                 # Video display grid
│   └── ProgressIndicator.tsx         # Loading progress
├── lib/
│   └── api-client.ts                 # API client with mock fallback
├── types/
│   └── index.ts                      # TypeScript type definitions
└── public/                           # Static assets
```

## API Integration

### Runway ML API
The application is designed to integrate with Runway ML API for video generation. To use the real API:

1. Sign up at [Runway ML](https://runwayml.com/)
2. Get your API key
3. Add it to `.env.local` as `RUNWAY_API_KEY`

### Mock API
If no API key is provided, the application uses a mock API that returns sample videos for demonstration purposes.

## Usage

### Generate Videos
1. Navigate to the "Generate" page
2. Enter a descriptive prompt (e.g., "Create a motivational video with mountain scenery")
3. Optionally upload images
4. Select video style and duration
5. Click "Generate Videos"
6. Wait for AI to generate multiple variations
7. Preview and download your favorite videos

### Gallery
- Browse trending videos created by the community
- Filter by style (cinematic, cartoon, explainer, etc.)
- View likes and views for each video

## Customization

### Adding New Video Styles
Edit `types/index.ts` to add new video styles:
```typescript
export type VideoStyle = 'cinematic' | 'cartoon' | 'explainer' | 'realistic' | 'abstract' | 'your-new-style';
```

### Changing Video Count
Modify the count parameter in `app/api/generate-videos/route.ts`:
```typescript
const videos = await videoAPI.generateVideos(
  prompt,
  imageUrls,
  style as any,
  duration,
  5 // Change this number
);
```

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please open an issue on GitHub.

## Acknowledgments

- Built with Next.js and React
- Styled with Tailwind CSS
- Sample videos from Google's test video bucket
- Placeholder images from Picsum
