'use client';

import { useState } from 'react';
import InputForm from '@/components/InputForm';
import VideoGrid from '@/components/VideoGrid';
import ProgressIndicator from '@/components/ProgressIndicator';
import { VideoResult } from '@/types';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

export default function GeneratePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [videos, setVideos] = useState<VideoResult[]>([]);
  const [currentPrompt, setCurrentPrompt] = useState('');

  const handleSubmit = async (data: {
    prompt: string;
    images: File[];
    style: string;
    duration: number;
  }) => {
    setIsLoading(true);
    setProgress(0);
    setCurrentPrompt(data.prompt);
    setVideos([]);

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 300);

      const formData = new FormData();
      formData.append('prompt', data.prompt);
      formData.append('style', data.style);
      formData.append('duration', data.duration.toString());
      data.images.forEach((image) => {
        formData.append('images', image);
      });

      const response = await fetch('/api/generate-videos', {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressInterval);
      setProgress(100);

      if (!response.ok) {
        throw new Error('Failed to generate videos');
      }

      const result = await response.json();
      setVideos(result.videos);
    } catch (error) {
      console.error('Error generating videos:', error);
      alert('Failed to generate videos. Please try again.');
    } finally {
      setIsLoading(false);
      setTimeout(() => setProgress(0), 1000);
    }
  };

  const handleDownloadAll = async () => {
    const zip = new JSZip();
    
    for (let i = 0; i < videos.length; i++) {
      const video = videos[i];
      try {
        const response = await fetch(video.url);
        const blob = await response.blob();
        zip.file(`video-${i + 1}.mp4`, blob);
      } catch (error) {
        console.error(`Failed to download video ${i + 1}:`, error);
      }
    }

    const content = await zip.generateAsync({ type: 'blob' });
    saveAs(content, `videos-${Date.now()}.zip`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Generate AI Videos
          </h1>
          <p className="text-lg text-gray-600">
            Describe your vision and let AI create multiple video variations
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="bg-white rounded-xl shadow-sm p-6 lg:p-8 h-fit">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Video Settings
            </h2>
            <InputForm onSubmit={handleSubmit} isLoading={isLoading} />
          </div>

          {/* Results */}
          <div className="bg-white rounded-xl shadow-sm p-6 lg:p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
              Generated Videos
            </h2>

            {isLoading && (
              <div className="mb-8">
                <ProgressIndicator
                  progress={progress}
                  message={`Creating videos for: "${currentPrompt}"`}
                />
              </div>
            )}

            <VideoGrid videos={videos} onDownloadAll={handleDownloadAll} />

            {!isLoading && videos.length === 0 && (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-12 h-12 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Ready to Create
                </h3>
                <p className="text-gray-500">
                  Fill in the form and click Generate to create your videos
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">
            💡 Tips for Better Results
          </h3>
          <ul className="space-y-2 text-blue-800">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Be specific and descriptive in your prompts</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Upload high-quality images for better video quality</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Try different styles to see which works best for your content</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Shorter videos (3-5 seconds) generate faster</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
