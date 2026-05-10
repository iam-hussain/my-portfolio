import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt =
  'Jakir Hussain — Senior Full-Stack & AI Platform Engineer | Multi-Agent Systems · LangChain · LangGraph · RAG'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: '#05060d',
          padding: '60px 80px',
          fontFamily: 'system-ui, sans-serif',
          position: 'relative',
          overflow: 'hidden',
          color: '#e7ecff',
        }}
      >
        {/* Neon glow orbs */}
        <div style={{
          position: 'absolute', top: -180, left: -120, width: 600, height: 600, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,240,255,0.30) 0%, transparent 65%)', display: 'flex',
        }} />
        <div style={{
          position: 'absolute', bottom: -200, right: -160, width: 700, height: 700, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,61,240,0.22) 0%, transparent 65%)', display: 'flex',
        }} />

        {/* Top neon bar */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 4,
          background: 'linear-gradient(90deg,#00f0ff 0%,#a972ff 50%,#ff3df0 100%)', display: 'flex',
        }} />

        {/* Header: monogram + status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 18 }}>
          <div style={{
            width: 64, height: 64, borderRadius: 12,
            background: 'linear-gradient(135deg,#00f0ff,#a972ff,#ff3df0)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#001016', fontSize: 26, fontWeight: 900, letterSpacing: 1,
          }}>JH</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ fontSize: 16, color: '#00f0ff', letterSpacing: 2, display: 'flex' }}>
              JAKIR.EXE · v8.2
            </div>
            <div style={{ fontSize: 14, color: '#6d75a3', display: 'flex' }}>
              iam-hussain.site · Dubai · GMT+4
            </div>
          </div>
        </div>

        {/* Name */}
        <div style={{
          fontSize: 96, fontWeight: 800, color: '#e7ecff', letterSpacing: -3, lineHeight: 1, display: 'flex',
        }}>
          Jakir Hussain
        </div>

        {/* Role */}
        <div style={{
          fontSize: 32, fontWeight: 600, color: '#00f0ff', marginTop: 16, display: 'flex',
        }}>
          Senior Full-Stack & AI Platform Engineer
        </div>

        {/* Specialties */}
        <div style={{
          fontSize: 22, color: '#a7b0d4', marginTop: 18, lineHeight: 1.5, display: 'flex',
        }}>
          Multi-Agent LLM Systems · LangChain · LangGraph · RAG · MCP · Node.js
        </div>

        {/* Tag chips */}
        <div style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap' }}>
          {[
            { label: 'Enterprise AI',    color: '#00f0ff' },
            { label: 'Multi-Agent',      color: '#7cffa3' },
            { label: 'RAG Pipelines',    color: '#ffc24a' },
            { label: 'Cloud-Native',     color: '#a972ff' },
            { label: '8+ Years',         color: '#ff3df0' },
          ].map(({ label, color }) => (
            <div key={label} style={{
              padding: '8px 16px', borderRadius: 6, border: `1px solid ${color}`,
              background: 'rgba(13,18,36,0.7)', color, fontSize: 18, fontWeight: 600, display: 'flex',
            }}>
              {label}
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div style={{
          position: 'absolute', bottom: 36, left: 80, right: 80,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{ fontSize: 17, color: '#6d75a3', display: 'flex' }}>
            ▶ +27% engagement · −40% release cycle · 50K+ users served
          </div>
          <div style={{ fontSize: 15, color: '#7cffa3', display: 'flex' }}>
            ● OPEN TO QUESTS
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
