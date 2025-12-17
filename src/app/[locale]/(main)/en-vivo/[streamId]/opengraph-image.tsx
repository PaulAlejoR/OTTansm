import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Stream en vivo';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image({ params }: { params: { streamId: string } }) {
  return new ImageResponse(
    <div
      style={{
        fontSize: 128,
        background: 'linear-gradient(to bottom, #dc2626, #ef4444)',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: 'bold',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center' }}>🔴 EN VIVO</div>
      <div style={{ fontSize: 48, marginTop: 20 }}>Stream {params.streamId}</div>
    </div>,
    {
      ...size,
    }
  );
}
