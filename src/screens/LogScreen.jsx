export default function LogScreen({ sessions, onOpenDetail }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', animation: 'fadeUp .45s ease' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'var(--backdrop)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'var(--scrim)' }} />
      <div style={{ position: 'absolute', inset: 0, overflowY: 'auto' }}>
        <div style={{ padding: '72px 24px 18px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.26em', color: 'var(--on2)', textTransform: 'uppercase' }}>The Log</div>
          <div style={{ fontSize: 38, fontWeight: 600, color: 'var(--on)', letterSpacing: '-0.02em', marginTop: 6 }}>127 sessions</div>
          <div style={{ fontSize: 14, color: 'var(--on2)', marginTop: 4 }}>Every read, since March. An honest record.</div>
        </div>

        <div style={{ padding: '8px 20px 120px', display: 'flex', flexDirection: 'column', gap: 13 }}>
          {sessions.map((s, i) => (
            <SessionCard key={i} session={s} onOpen={() => onOpenDetail(s)} />
          ))}
        </div>
      </div>
    </div>
  )
}

function SessionCard({ session: s, onOpen }) {
  return (
    <div
      onClick={onOpen}
      style={{
        cursor: 'pointer',
        background: 'var(--glass)',
        WebkitBackdropFilter: 'blur(22px) saturate(135%)',
        backdropFilter: 'blur(22px) saturate(135%)',
        border: '1px solid var(--edge)',
        borderRadius: 22, overflow: 'hidden',
        boxShadow: '0 14px 40px -16px rgba(0,0,0,0.55), inset 0 1px 0 var(--edge)',
        display: 'flex',
        transition: 'transform .2s',
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
      onMouseLeave={e => e.currentTarget.style.transform = ''}
    >
      <div style={s.thumbStyle} />
      <div style={{ padding: '17px 18px', flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.14em', color: 'var(--on2)', textTransform: 'uppercase' }}>{s.date}</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 18, color: 'var(--on)' }}>{s.idx}</span>
            <span style={{ fontSize: 11, color: s.dColorGlass }}>{s.deltaStr}</span>
          </div>
        </div>
        <div style={{ fontSize: 15, color: 'var(--on)', lineHeight: 1.36, marginTop: 9, fontWeight: 500 }}>{s.quote}</div>
        <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
          {s.tags.map((tag, i) => (
            <span key={i} style={{
              fontFamily: 'var(--font-mono)', fontSize: 9.5, letterSpacing: '0.08em',
              color: 'var(--on2)', border: '1px solid var(--edge)',
              padding: '3px 8px', borderRadius: 20, textTransform: 'uppercase',
            }}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
