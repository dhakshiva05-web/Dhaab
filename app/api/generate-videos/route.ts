import { NextRequest, NextResponse } from 'next/server';
import { videoAPI } from '@/lib/api-client';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const prompt = formData.get('prompt') as string;
    const style = formData.get('style') as string;
    const duration = parseInt(formData.get('duration') as string);
    const imageFiles = formData.getAll('images') as File[];

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // Convert images to base64 or URLs (simplified for demo)
    const imageUrls: string[] = [];
    for (const file of imageFiles) {
      if (file.size > 0) {
        // In production, upload to cloud storage and get URLs
        const buffer = await file.arrayBuffer();
        const base64 = Buffer.from(buffer).toString('base64');
        imageUrls.push(`data:${file.type};base64,${base64}`);
      }
    }

    // Generate videos using API client
    const videos = await videoAPI.generateVideos(
      prompt,
      imageUrls,
      style as any,
      duration,
      3 // Generate 3 variations
    );

    return NextResponse.json({
      success: true,
      jobId: `job-${Date.now()}`,
      videos,
      prompt,
      style,
      duration,
    });
  } catch (error) {
    console.error('Video generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate videos' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const jobId = searchParams.get('jobId');

  if (!jobId) {
    return NextResponse.json(
      { error: 'Job ID is required' },
      { status: 400 }
    );
  }

  try {
    const result = await videoAPI.checkStatus(jobId);
    return NextResponse.json(result);
  } catch (error) {
    console.error('Status check error:', error);
    return NextResponse.json(
      { error: 'Failed to check status' },
      { status: 500 }
    );
  }
}
