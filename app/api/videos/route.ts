import { NextRequest, NextResponse } from 'next/server';

// Mock video history
const mockVideos = [
  {
    id: 'video-1',
    prompt: 'A serene mountain landscape at sunset',
    style: 'cinematic',
    duration: 5,
    videos: [
      {
        id: 'v1-1',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        thumbnail: 'https://picsum.photos/seed/v1/640/360',
        status: 'completed',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
    ],
  },
  {
    id: 'video-2',
    prompt: 'Animated cartoon characters dancing',
    style: 'cartoon',
    duration: 8,
    videos: [
      {
        id: 'v2-1',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
        thumbnail: 'https://picsum.photos/seed/v2/640/360',
        status: 'completed',
        createdAt: new Date(Date.now() - 172800000).toISOString(),
      },
    ],
  },
];

export async function GET(request: NextRequest) {
  try {
    // In production, fetch from database based on user session
    return NextResponse.json({
      success: true,
      videos: mockVideos,
    });
  } catch (error) {
    console.error('Fetch videos error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch videos' },
      { status: 500 }
    );
  }
}
