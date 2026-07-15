import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Trishla Mishra — AI / GenAI Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background:
            'linear-gradient(135deg, #070014 0%, #1a0530 50%, #0e0420 100%)',
          color: '#F5F3FF',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Glow */}
        <div
          style={{
            position: 'absolute',
            top: '-100px',
            right: '-100px',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(168,85,247,0.4), transparent 70%)',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-150px',
            left: '-100px',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(236,72,153,0.3), transparent 70%)',
            display: 'flex',
          }}
        />

        {/* Eyebrow */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: '#A855F7',
              boxShadow: '0 0 24px #A855F7',
              display: 'flex',
            }}
          />
          <div
            style={{
              fontSize: '20px',
              color: '#A855F7',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              fontWeight: 600,
            }}
          >
            AI / GENAI ENGINEER · OPEN TO ROLES
          </div>
        </div>

        {/* Headline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          }}
        >
          <div
            style={{
              fontSize: '88px',
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: '-0.02em',
              maxWidth: '1000px',
            }}
          >
            <span>I ship production</span>
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #A855F7 0%, #EC4899 50%, #22D3EE 100%)',
                backgroundClip: 'text',
                color: 'transparent',
                fontStyle: 'italic',
              }}
            >
              LLM agents & RAG systems.
            </span>
          </div>
          <div style={{ fontSize: '24px', color: '#8d83b0', maxWidth: '900px' }}>
            Trishla Mishra · trishla.dev
          </div>
        </div>

        {/* Footer row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '20px',
            color: '#8d83b0',
          }}
        >
          <div style={{ display: 'flex', gap: '32px' }}>
            <span>LangChain</span>
            <span style={{ color: '#A855F7' }}>◆</span>
            <span>GPT-4o · RAG</span>
            <span style={{ color: '#A855F7' }}>◆</span>
            <span>FastAPI · pgvector</span>
          </div>
          <div style={{ color: '#EC4899', fontWeight: 600 }}>OPEN TO AI / GENAI ROLES</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
