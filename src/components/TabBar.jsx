export default function TabBar({ tab, onGo, onGlass }) {
  const tabColor = (key) => onGlass
    ? (tab === key ? 'var(--on)' : 'var(--on2)')
    : (tab === key ? 'var(--accent)' : 'var(--ink2)')

  const style = onGlass
    ? {
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 40,
        background: 'var(--glass)',
        WebkitBackdropFilter: 'blur(24px) saturate(140%)',
        backdropFilter: 'blur(24px) saturate(140%)',
        borderTop: '1px solid var(--edge)',
        padding: '11px 28px 26px', display: 'flex', justifyContent: 'space-between',
      }
    : {
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 40,
        background: 'color-mix(in srgb, var(--surface) 86%, transparent)',
        WebkitBackdropFilter: 'blur(20px) saturate(150%)',
        backdropFilter: 'blur(20px) saturate(150%)',
        borderTop: '1px solid var(--line)',
        padding: '11px 28px 26px', display: 'flex', justifyContent: 'space-between',
      }

  const btn = { background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, fontFamily: 'inherit', flex: 1 }

  return (
    <div style={style}>
      <button onClick={() => onGo('today')} style={{ ...btn, color: tabColor('today') }}>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="11" cy="11" r="4" stroke="currentColor" strokeWidth="1.6"/>
          <path d="M11 1.5v2.5M11 18v2.5M1.5 11h2.5M18 11h2.5M4.2 4.2l1.8 1.8M16 16l1.8 1.8M17.8 4.2L16 6M6 16l-1.8 1.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
        <span style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.01em' }}>Today</span>
      </button>
      <button onClick={() => onGo('log')} style={{ ...btn, color: tabColor('log') }}>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <path d="M3 5.5h16M3 11h16M3 16.5h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
        </svg>
        <span style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.01em' }}>Log</span>
      </button>
      <button onClick={() => onGo('profile')} style={{ ...btn, color: tabColor('profile') }}>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <rect x="11" y="2.5" width="12" height="12" rx="2" transform="rotate(45 11 2.5)" stroke="currentColor" strokeWidth="1.6"/>
        </svg>
        <span style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.01em' }}>Profile</span>
      </button>
    </div>
  )
}
