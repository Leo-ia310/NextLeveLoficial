import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const channelId = request.nextUrl.searchParams.get('channelId');

  if (!channelId) {
    return NextResponse.json({ error: 'Missing channelId parameter' }, { status: 400 });
  }

  try {
    const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
    const response = await fetch(rssUrl);
    
    if (!response.ok) {
      return NextResponse.json({ error: 'Failed to fetch RSS feed' }, { status: 500 });
    }

    const xmlText = await response.text();
    
    // Parse XML y extraer datos
    const videos: Array<{
      videoId: string;
      title: string;
      published: string;
      description: string;
      thumbnail: string;
    }> = [];
    
    // Usar regex para extraer videoId, title, published, description y thumbnail
    const entryRegex = /<entry>(.*?)<\/entry>/gs;
    const entries = xmlText.match(entryRegex);
    
    if (entries) {
      for (const entry of entries) {
        const videoIdMatch = entry.match(/<yt:videoId>(.*?)<\/yt:videoId>/);
        const titleMatch = entry.match(/<title>(.*?)<\/title>/);
        const publishedMatch = entry.match(/<published>(.*?)<\/published>/);
        const descriptionMatch = entry.match(/<media:description>(.*?)<\/media:description>/);
        const thumbnailMatch = entry.match(/<media:thumbnail url="(.*?)"/);
        
        if (videoIdMatch && titleMatch && publishedMatch) {
          videos.push({
            videoId: videoIdMatch[1],
            title: titleMatch[1],
            published: publishedMatch[1],
            description: descriptionMatch ? descriptionMatch[1] : '',
            thumbnail: thumbnailMatch ? thumbnailMatch[1] : `https://i.ytimg.com/vi/${videoIdMatch[1]}/hqdefault.jpg`,
          });
        }
      }
    }
    
    return NextResponse.json({ videos });
  } catch (error) {
    console.error('Error fetching YouTube RSS:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}