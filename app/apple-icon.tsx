import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #132033 0%, #080E18 100%)',
          borderRadius: 38,
          border: '4px solid #D4A64A',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 14,
            borderRadius: 24,
            border: '1.5px solid rgba(212, 166, 74, 0.35)',
            display: 'flex',
          }}
        />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              fontSize: 94,
              fontWeight: 700,
              fontFamily: 'Georgia, serif',
              color: '#F5C45E',
              lineHeight: 1,
              letterSpacing: '-0.02em',
            }}
          >
            S
          </div>
          <div
            style={{
              marginTop: 6,
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: '0.22em',
              color: '#D4A64A',
              fontFamily: 'monospace',
            }}
          >
            35.5K
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
