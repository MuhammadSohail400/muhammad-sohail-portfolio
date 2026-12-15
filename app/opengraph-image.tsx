
import { ImageResponse } from 'next/og';

export const alt = 'Muhammad Sohail — Junior AI Engineer and Full-Stack Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamic = 'force-static';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          justifyContent: 'space-between',
          padding: '76px',
          color: '#e8f1ff',
          background: 'linear-gradient(135deg, #080b12 0%, #101b31 58%, #102b50 100%)',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 16,
            color: '#93c5fd',
            fontSize: 25,
            letterSpacing: 5,
          }}
        >
          <span
            style={{
              display: 'flex',
              width: 12,
              height: 12,
              borderRadius: 20,
              background: '#3b82f6',
            }}
          />
          PORTFOLIO
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: -3,
            }}
          >
            Muhammad Sohail
            <span style={{ display: 'flex', color: '#60a5fa' }}>.</span>
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: 34,
              color: '#bfdbfe',
            }}
          >
            Junior AI Engineer | Full-Stack Developer
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: 24,
              color: '#a8b6cc',
            }}
          >
            Building practical web applications. Exploring intelligent systems.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            fontSize: 20,
            color: '#93a4bd',
          }}
        >
          <span style={{ display: 'flex' }}>FULL-STACK ENGINEERING</span>
          <span style={{ display: 'flex' }}>APPLIED AI LEARNING</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
