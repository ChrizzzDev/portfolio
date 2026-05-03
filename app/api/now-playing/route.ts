import { NextResponse } from 'next/server';

export async function GET() {
  const API_KEY = process.env.LASTFM_API_KEY;
  const USER = process.env.LASTFM_USER;
  const URL = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${USER}&api_key=${API_KEY}&format=json&limit=1`;

  try {
    const response = await fetch(URL, { 
      next: { revalidate: 60 } 
    });
    
    const data = await response.json();
    const track = data.recenttracks.track[0];

    return NextResponse.json({
      title: track.name,
      artist: track.artist['#text'],
      image: track.image[3]['#text'],
      isPlaying: track['@attr']?.nowplaying === 'true'
    });
  } catch (error) {
    return NextResponse.json({ isPlaying: false }, { status: 500 });
  }
}