export interface VideoGenerationRequest {
  prompt: string;
  images: File[];
  style: VideoStyle;
  duration: number;
}

export type VideoStyle = 'cinematic' | 'cartoon' | 'explainer' | 'realistic' | 'abstract';

export interface VideoResult {
  id: string;
  url: string;
  thumbnail: string;
  status: 'processing' | 'completed' | 'failed';
  createdAt: string;
}

export interface GenerationResponse {
  jobId: string;
  videos: VideoResult[];
  prompt: string;
  style: VideoStyle;
  duration: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  image?: string;
}

export interface TrendingVideo {
  id: string;
  prompt: string;
  videoUrl: string;
  thumbnail: string;
  likes: number;
  views: number;
}
