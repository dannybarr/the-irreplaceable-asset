export default function TodayScreen({ done, onBegin, onGoProfile }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', background: 'var(--bg)', animation: 'fadeUp .45s ease' }}>
      {/* Hero */}
      <div style={{ position: 'relative', height: 478 }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'var(--hero)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(8,6,4,0.34) 0%, rgba(8,6,4,0.05) 32%, rgba(8,6,4,0.18) 64%, var(--bg) 100%)' }} />
        <div style={{ position: 'absolute', left: 26, right: 26, bottom: 34, color: '#fff' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.26em', opacity: 0.82, textTransform: 'uppercase', marginBottom: 14 }}>
            Friday — June 20
          </div>
          <div style={{ fontSize: 34, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.04 }}>
            Good morning,<br />Alex.
          </div>
          <div style={{ fontSize: 15.5, lineHeight: 1.5, opacity: 0.9, marginTop: 14, maxWidth: 300 }}>
            The mind you bring to today is the only asset that compounds. Let's take its measure.
          </div>
        </div>
      </div>

      <div style={{ padding: '6px 20px 120px' }}>
        {!done ? (
          <BeginCard onBegin={onBegin} />
        ) : (
          <DoneCard onGoProfile={onGoProfile} />
        )}

        {/* Stats row */}
        <div style={{ display: 'flex', gap: 12, marginTop: 14 }}>
          <div style={{ flex: 1, background: 'var(--surface)', borderRadius: 20, padding: '18px 20px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.18em', color: 'var(--ink2)', textTransform: 'uppercase' }}>Yesterday</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 8 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 30, fontWeight: 500, color: 'var(--ink)' }}>75</span>
              <span style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 600 }}>▲ 3</span>
            </div>
          </div>
          <div style={{ flex: 1, background: 'var(--surface)', borderRadius: 20, padding: '18px 20px' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.18em', color: 'var(--ink2)', textTransform: 'uppercase' }}>Streak</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 8 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 30, fontWeight: 500, color: 'var(--ink)' }}>18</span>
              <span style={{ fontSize: 13, color: 'var(--ink2)' }}>weeks</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function BeginCard({ onBegin }) {
  return (
    <button
      onClick={onBegin}
      style={{
        width: '100%', textAlign: 'left', border: 'none', cursor: 'pointer',
        background: 'var(--surface)', borderRadius: 24, padding: '24px 24px 22px',
        boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 18px 40px -28px rgba(0,0,0,0.3)',
        fontFamily: 'inherit', display: 'block',
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.04), 0 26px 48px -28px rgba(0,0,0,0.34)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.04), 0 18px 40px -28px rgba(0,0,0,0.3)' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.22em', color: 'var(--ink2)', textTransform: 'uppercase' }}>Today's session</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink2)' }}>6 questions · ~4 min</div>
      </div>
      <div style={{ fontSize: 23, fontWeight: 600, color: 'var(--ink)', letterSpacing: '-0.01em', marginTop: 16, lineHeight: 1.22 }}>
        A short conversation about your energy, focus, and intent.
      </div>
      <div style={{ marginTop: 22 }}>
        <div style={{
          height: 50, borderRadius: 14, background: 'var(--ink)', color: 'var(--bg)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
          fontSize: 15, fontWeight: 600,
        }}>
          <svg width="13" height="18" viewBox="0 0 13 18" fill="none">
            <rect x="3.5" y="0.8" width="6" height="10" rx="3" fill="currentColor"/>
            <path d="M1 8.5a5.5 5.5 0 0 0 11 0M6.5 14v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          Begin — speak or type
        </div>
      </div>
    </button>
  )
}

function DoneCard({ onGoProfile }) {
  return (
    <div
      onClick={onGoProfile}
      style={{
        cursor: 'pointer', background: 'var(--surface)', borderRadius: 24, padding: 24,
        boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 18px 40px -28px rgba(0,0,0,0.3)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.22em', color: 'var(--accent)', textTransform: 'uppercase' }}>✓ Logged · 8:14 am</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink2)' }}>View read →</div>
      </div>
      <div style={{ fontSize: 21, fontWeight: 600, color: 'var(--ink)', marginTop: 14, lineHeight: 1.3 }}>
        Energy and agency are trending up. Your morning is your sharpest asset — protect it.
      </div>
    </div>
  )
}
