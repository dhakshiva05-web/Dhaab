'use client';

import { useState, useEffect } from 'react';

interface TrendingVideo {
  id: string;
  prompt: string;
  videoUrl: string;
  thumbnail: string;
  style: string;
  likes: number;
  views: number;
}

const mockTrendingVideos: TrendingVideo[] = [
  {
    id: '1',
    prompt: 'A serene mountain landscape at sunset with golden hour lighting',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnail: 'https://picsum.photos/seed/gallery1/640/360',
    style: 'cinematic',
    likes: 1234,
    views: 5678,
  },
  {
    id: '2',
    prompt: 'Animated cartoon characters dancing in a colorful world',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    thumbnail: 'https://picsum.photos/seed/gallery2/640/360',
    style: 'cartoon',
    likes: 987,
    views: 4321,
  },
  {
    id: '3',
    prompt: 'Modern tech product showcase with sleek transitions',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnail: 'https://picsum.photos/seed/gallery3/640/360',
    style: 'explainer',
    likes: 2345,
    views: 8901,
  },
  {
    id: '4',
    prompt: 'Abstract geometric patterns morphing and flowing',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    thumbnail: 'https://picsum.photos/seed/gallery4/640/360',
    style: 'abstract',
    likes: 876,
    views: 3456,
  },
  {
    id: '5',
    prompt: 'Realistic nature documentary style wildlife footage',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    thumbnail: 'https://picsum.photos/seed/gallery5/640/360',
    style: 'realistic',
    likes: 1567,
    views: 6789,
  },
  {
    id: '6',
    prompt: 'Futuristic city skyline with neon lights at night',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnail: 'https://picsum.photos/seed/gallery6/640/360',
    style: 'cinematic',
    likes: 3456,
    views: 12345,
  },
];

export default function GalleryPage() {
  const [videos, setVideos] = useState<TrendingVideo[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setVideos(mockTrendingVideos);
      setIsLoading(false);
    }, 500);
  }, []);

  const filteredVideos =
    filter === 'all'
      ? videos
      : videos.filter((video) => video.style === filter);

  const styles = ['all', 'cinematic', 'cartoon', 'explainer', 'realistic', 'abstract'];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Trending Videos
          </h1>
          <p className="text-lg text-gray-600">
            Explore amazing videos created by our community
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {styles.map((style) => (
            <button
              key={style}
              onClick={() => setFilter(style)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                filter === style
                  ? 'gradient-bg text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {style}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm overflow-hidden animate-pulse">
                <div className="aspect-video bg-gray-200" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                  <div className="flex justify-between">
                    <div className="h-3 bg-gray-200 rounded w-16" />
                    <div className="h-3 bg-gray-200 rounded w-16" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Video Grid */}
        {!isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((video) => (
              <div
                key={video.id}
                className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow group"
              >
                <div className="relative aspect-video bg-gray-100">
                  <video
                    src={video.videoUrl}
                    poster={video.thumbnail}
                    controls
                    className="w-full h-full object-cover"
                  >
                    Your browser does not support the video tag.
                  </video>
                  <div className="absolute top-2 right-2 px-2 py-1 bg-black/70 text-white text-xs rounded capitalize">
                    {video.style}
                  </div>
                </div>

                <div className="p-4">
                  <p className="text-gray-900 font-medium mb-3 line-clamp-2">
                    {video.prompt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                      </svg>
                      <span>{video.likes.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                      <span>{video.views.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredVideos.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No videos found
            </h3>
            <p className="text-gray-500">
              Try selecting a different style filter
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
