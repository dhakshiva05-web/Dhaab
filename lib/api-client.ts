import axios from 'axios';
import { VideoResult, VideoStyle } from '@/types';

// Mock video URLs for demo purposes
const MOCK_VIDEO_URLS = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
];

const MOCK_THUMBNAILS = [
  'https://picsum.photos/seed/video1/640/360',
  'https://picsum.photos/seed/video2/640/360',
  'https://picsum.photos/seed/video3/640/360',
  'https://picsum.photos/seed/video4/640/360',
  'https://picsum.photos/seed/video5/640/360',
];

export class VideoAPIClient {
  private apiKey: string;
  private baseUrl: string;

  constructor(apiKey?: string) {
    this.apiKey = apiKey || process.env.RUNWAY_API_KEY || '';
    this.baseUrl = 'https://api.runwayml.com/v1'; // Example endpoint
  }

  async generateVideos(
    prompt: string,
    images: string[],
    style: VideoStyle,
    duration: number,
    count: number = 3
  ): Promise<VideoResult[]> {
    // If no API key, use mock generation
    if (!this.apiKey || this.apiKey === 'your_runway_api_key_here') {
      return this.mockGenerateVideos(count);
    }

    try {
      // Real API call would go here
      const response = await axios.post(
        `${this.baseUrl}/generate`,
        {
          prompt,
          images,
          style,
          duration,
          count,
        },
        {
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
        }
      );

      return response.data.videos;
    } catch (error) {
      console.error('API Error:', error);
      // Fallback to mock on error
      return this.mockGenerateVideos(count);
    }
  }

  private mockGenerateVideos(count: number): Promise<VideoResult[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const videos: VideoResult[] = Array.from({ length: count }, (_, i) => ({
          id: `video-${Date.now()}-${i}`,
          url: MOCK_VIDEO_URLS[i % MOCK_VIDEO_URLS.length],
          thumbnail: MOCK_THUMBNAILS[i % MOCK_THUMBNAILS.length],
          status: 'completed' as const,
          createdAt: new Date().toISOString(),
        }));
        resolve(videos);
      }, 2000); // Simulate API delay
    });
  }

  async checkStatus(jobId: string): Promise<{ status: string; videos?: VideoResult[] }> {
    // Mock status check
    return {
      status: 'completed',
      videos: await this.mockGenerateVideos(3),
    };
  }
}

export const videoAPI = new VideoAPIClient();
