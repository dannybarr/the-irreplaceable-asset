export default function ProfileScreen({ domains, manage, trendLine, trendArea }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', animation: 'fadeUp .45s ease' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'var(--backdrop)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'var(--scrim)' }} />
      <div style={{ position: 'absolute', inset: 0, overflowY: 'auto' }}>
        <div style={{ position: 'relative', padding: '62px 26px 22px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--on)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <div style={{ width: 8, height: 8, background: 'var(--on)', transform: 'rotate(45deg)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em', color: 'var(--on2)' }}>ASSET INDEX</span>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--on2)' }}>Alex Mercer</span>
          </div>

          <div style={{ color: 'var(--on)', marginTop: 26 }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 78, fontWeight: 500, lineHeight: 0.82, letterSpacing: '-0.03em' }}>78</div>
              <div style={{ paddingBottom: 10 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--accent-bright)' }}>▲ 3 this week</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.22em', color: 'var(--on2)', marginTop: 3 }}>SHARP</div>
              </div>
            </div>
            <div style={{ fontSize: 14.5, lineHeight: 1.5, color: 'var(--on)', opacity: 0.94, marginTop: 14, maxWidth: 310 }}>
              You're operating near your peak. Creativity and agency are leading — stress is the one to watch.
            </div>
          </div>
        </div>

        <div style={{ padding: '6px 20px 120px' }}>
          {/* Five assets */}
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.22em', color: 'var(--on2)', textTransform: 'uppercase', padding: '14px 4px 12px' }}>
            Your five assets
          </div>
          <div style={{
            background: 'var(--glass)',
            WebkitBackdropFilter: 'blur(22px) saturate(135%)',
            backdropFilter: 'blur(22px) saturate(135%)',
            border: '1px solid var(--edge)', borderRadius: 24, padding: '6px 20px',
            boxShadow: '0 14px 40px -16px rgba(0,0,0,0.5), inset 0 1px 0 var(--edge)',
          }}>
            {domains.map((d, i) => (
              <DomainRow key={i} domain={d} />
            ))}
          </div>

          {/* Manage */}
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.22em', color: 'var(--on2)', textTransform: 'uppercase', padding: '26px 4px 12px' }}>
            Manage your energy
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {manage.map((m, i) => (
              <ManageCard key={i} item={m} />
            ))}
          </div>

          {/* Trend */}
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: '0.22em', color: 'var(--on2)', textTransform: 'uppercase', padding: '26px 4px 12px' }}>
            Asset index · 30 days
          </div>
          <div style={{
            background: 'var(--glass)',
            WebkitBackdropFilter: 'blur(22px) saturate(135%)',
            backdropFilter: 'blur(22px) saturate(135%)',
            border: '1px solid var(--edge)', borderRadius: 24, padding: '22px 22px 18px',
            boxShadow: '0 14px 40px -16px rgba(0,0,0,0.5), inset 0 1px 0 var(--edge)',
          }}>
            <svg width="100%" height="92" viewBox="0 0 320 92" preserveAspectRatio="none">
              <polyline points={trendArea} fill="var(--accent-bright)" fillOpacity="0.14" stroke="none"/>
              <polyline points={trendLine} fill="none" stroke="var(--accent-bright)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--on2)', letterSpacing: '0.1em' }}>
              <span>MAY 21</span><span>RANGE 64–81</span><span>JUN 20</span>
            </div>
          </div>

          {/* Weekly theme */}
          <div style={{ position: 'relative', borderRadius: 24, overflow: 'hidden', marginTop: 14, height: 188, border: '1px solid var(--edge)' }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'var(--hero-alt)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(8,6,4,0.78), rgba(8,6,4,0.12))' }} />
            <div style={{ position: 'absolute', left: 22, right: 22, bottom: 22, color: '#fff' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.22em', opacity: 0.85 }}>THIS WEEK'S THEME</div>
              <div style={{ fontSize: 21, fontWeight: 600, marginTop: 9, lineHeight: 1.25 }}>
                "Attention is the rarest currency you own. Spend it on purpose."
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function DomainRow({ domain: d }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '17px 0', borderBottom: `1px solid ${d.borderGlass}` }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 9 }}>
          <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--on)' }}>{d.name}</span>
          <span style={{ fontSize: 11.5, color: d.dColorGlass }}>{d.deltaStr}</span>
        </div>
        <div style={{ height: 5, borderRadius: 3, background: 'var(--edge)', marginTop: 11, overflow: 'hidden' }}>
          <div style={{ width: `${d.val}%`, height: '100%', background: 'var(--accent-bright)', opacity: 0.9, borderRadius: 3 }} />
        </div>
      </div>
      <svg width="62" height="26" viewBox="0 0 62 26" preserveAspectRatio="none" style={{ flexShrink: 0, opacity: 0.6 }}>
        <polyline points={d.sparkPath} fill="none" stroke="var(--on)" strokeWidth="1.4" vectorEffect="non-scaling-stroke"/>
      </svg>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 500, color: 'var(--on)', width: 34, textAlign: 'right' }}>{d.val}</div>
    </div>
  )
}

function ManageCard({ item: m }) {
  return (
    <div style={{
      background: 'var(--glass)',
      WebkitBackdropFilter: 'blur(22px) saturate(135%)',
      backdropFilter: 'blur(22px) saturate(135%)',
      border: '1px solid var(--edge)', borderRadius: 20, padding: 20,
      boxShadow: '0 14px 40px -16px rgba(0,0,0,0.5), inset 0 1px 0 var(--edge)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 7, height: 7, background: 'var(--accent-bright)', transform: 'rotate(45deg)' }} />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.16em', color: 'var(--accent-bright)', textTransform: 'uppercase' }}>{m.tag}</span>
      </div>
      <div style={{ fontSize: 17, fontWeight: 600, color: 'var(--on)', marginTop: 11, lineHeight: 1.28 }}>{m.title}</div>
      <div style={{ fontSize: 14, color: 'var(--on2)', marginTop: 7, lineHeight: 1.5 }}>{m.body}</div>
    </div>
  )
}
