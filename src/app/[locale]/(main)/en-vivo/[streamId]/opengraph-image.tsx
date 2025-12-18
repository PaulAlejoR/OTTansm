import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Stream en vivo';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function Image({ _params }: { _params: { streamId: string } }) {
  return new ImageResponse(
    <div
      style={{
        fontSize: 128,
        background: 'linear-gradient(to bottom, #1e3a8a, #3b82f6)',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
      }}
    >
      <div style={{ fontSize: 60, marginBottom: 20 }}>🔴 EN VIVO</div>
      <div style={{ fontSize: 40 }}>Streaming Platform</div>
    </div>,
    {
      ...size,
    }
  );
}
