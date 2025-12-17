import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Video';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image({ params }: { params: { videoId: string } }) {
  return new ImageResponse(
    <div
      style={{
        fontSize: 128,
        background: 'linear-gradient(to bottom, #1e40af, #3b82f6)',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: 'bold',
      }}
    >
      Video {params.videoId}
    </div>,
    {
      ...size,
    }
  );
}
