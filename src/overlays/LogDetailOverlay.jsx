export default function LogDetailOverlay({ detail, onClose }) {
  const heroStyle = {
    position: 'absolute', inset: 0,
    backgroundImage: `url("${detail.photo}")`,
    backgroundSize: 'cover', backgroundPosition: 'center',
  }

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 75, overflowY: 'auto', background: 'var(--bg)', animation: 'fadeUp .35s ease' }}>
      <div style={{ position: 'relative', height: 300 }}>
        <div style={heroStyle} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(8,6,4,0.4), rgba(8,6,4,0.1) 40%, var(--bg))' }} />
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: 60, left: 22,
            background: 'rgba(255,255,255,0.16)', backdropFilter: 'blur(10px)',
            border: 'none', cursor: 'pointer', width: 36, height: 36,
            borderRadius: '50%', color: '#fff', fontSize: 16,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >←</button>
        <div style={{ position: 'absolute', left: 26, right: 26, bottom: 24, color: '#fff' }}>
          <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, letterSpacing: '0.2em', opacity: 0.85 }}>
            {detail.date} · {detail.idx}
          </div>
          <div style={{ fontSize: 25, fontWeight: 600, marginTop: 10, lineHeight: 1.22 }}>{detail.quote}</div>
        </div>
      </div>

      <div style={{ padding: '18px 24px 60px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {detail.transcript.map((x, i) => (
          <div key={i} style={{ borderLeft: '2px solid var(--line)', padding: '2px 0 2px 16px' }}>
            <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, letterSpacing: '0.16em', color: 'var(--accent)', textTransform: 'uppercase' }}>{x.q}</div>
            <div style={{ fontSize: 15.5, color: 'var(--ink)', marginTop: 7, lineHeight: 1.5 }}>{x.a}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
