import { useState, useRef, useCallback } from 'react' // useRef kept for listenTimerRef
import { THEMES, FONTS, QUESTIONS, DOMAINS_RAW, MANAGE, SESSIONS_RAW, TREND, spark, rot } from './data.js'
import TodayScreen from './screens/TodayScreen.jsx'
import LogScreen from './screens/LogScreen.jsx'
import ProfileScreen from './screens/ProfileScreen.jsx'
import CheckInOverlay from './overlays/CheckInOverlay.jsx'
import LogDetailOverlay from './overlays/LogDetailOverlay.jsx'
import TabBar from './components/TabBar.jsx'
import StyleSwitcher from './components/StyleSwitcher.jsx'

export default function App() {
  const [theme, setTheme] = useState('earth')
  const [tab, setTab] = useState('today')
  const [done, setDone] = useState(false)
  const [ci, setCi] = useState(null)
  const [detail, setDetail] = useState(null)
  const [typeface, setTypeface] = useState('Literary')

  const t = THEMES[theme]
  const f = FONTS[typeface] || FONTS.Literary
  const onGlass = tab === 'log' || tab === 'profile'

  const cssVars = {
    '--bg': t.bg, '--surface': t.surface, '--ink': t.ink, '--ink2': t.ink2,
    '--line': t.line, '--accent': t.accent, '--accent-bright': t.accentBright,
    '--glass': t.glass, '--edge': t.edge, '--on': t.on, '--on2': t.on2,
    '--scrim': t.scrim,
    '--font-main': f.main,
    '--font-mono': "'IBM Plex Mono',monospace",
    '--hero': `url("${rot(t.gallery)}")`,
    '--hero-alt': `url("${t.alt}")`,
    '--backdrop': `url("${rot(t.backdrops)}")`,
  }

  const go = useCallback((newTab) => setTab(newTab), [])

  // Check-in
  const begin = useCallback(() => setCi({ step: 0, mode: 'voice', listening: false, finished: false, answers: {} }), [])
  const close = useCallback(() => setCi(null), [])
  const finishToProfile = useCallback(() => { setCi(null); setDone(true); setTab('profile') }, [])

  const listenTimerRef = useRef(null)
  const toggleListen = useCallback(() => {
    setCi(prev => {
      if (!prev || prev.listening) return prev
      clearTimeout(listenTimerRef.current)
      listenTimerRef.current = setTimeout(() => {
        setCi(cur => {
          if (!cur) return cur
          const a = { ...cur.answers, [cur.step]: (QUESTIONS[cur.step].sample || 'Logged.') }
          return { ...cur, listening: false, answers: a }
        })
      }, 1700)
      return { ...prev, listening: true }
    })
  }, [])

  const onType = useCallback((e) => {
    setCi(prev => {
      if (!prev) return prev
      const a = { ...prev.answers, [prev.step]: e.target.value }
      return { ...prev, answers: a }
    })
  }, [])

  const pickScale = useCallback((v) => {
    setCi(prev => {
      if (!prev) return prev
      const a = { ...prev.answers, [prev.step]: v }
      return { ...prev, answers: a }
    })
  }, [])

  const setMode = useCallback((mode) => {
    setCi(prev => prev ? { ...prev, mode, listening: false } : prev)
  }, [])

  const next = useCallback(() => {
    setCi(prev => {
      if (!prev) return prev
      if (prev.step >= QUESTIONS.length - 1) return { ...prev, finished: true }
      return { ...prev, step: prev.step + 1, listening: false }
    })
  }, [])

  const openDetail = useCallback((s) => {
    const transcript = [
      { q: 'Energy', a: 'Charged, honestly. Slept well and the light this morning helped.' },
      { q: 'Stress regulation', a: s.quote },
      { q: 'Intention', a: 'Get the hard thing done before lunch, then let the day breathe.' },
    ]
    setDetail({ ...s, transcript })
  }, [])

  const closeDetail = useCallback(() => setDetail(null), [])

  // Derived data
  const domains = DOMAINS_RAW.map((d, i) => ({
    ...d,
    deltaStr: (d.delta >= 0 ? '▲ ' : '▼ ') + Math.abs(d.delta),
    dColorGlass: d.delta >= 0 ? 'var(--accent-bright)' : 'var(--on2)',
    barStyleGlass: `width:${d.val}%; height:100%; background:var(--accent-bright); opacity:.9; border-radius:3px;`,
    borderGlass: i === DOMAINS_RAW.length - 1 ? 'transparent' : 'var(--edge)',
    sparkPath: spark(d.spark, 62, 26),
  }))

  const sessions = SESSIONS_RAW.map(s => ({
    ...s,
    deltaStr: (s.delta >= 0 ? '▲' : '▼') + Math.abs(s.delta),
    dColorGlass: s.delta >= 0 ? 'var(--accent-bright)' : 'var(--on2)',
    thumbStyle: { width: 104, flexShrink: 0, alignSelf: 'stretch', backgroundImage: `url("${s.photo}")`, backgroundSize: 'cover', backgroundPosition: 'center' },
  }))

  const trendLine = spark(TREND, 320, 80).split(' ').map(p => {
    const [x, y] = p.split(',')
    return `${x},${(+y + 6).toFixed(1)}`
  }).join(' ')
  const trendArea = `0,92 ${trendLine} 320,92`

  const statusColor = (ci || tab === 'today' || onGlass) ? '#fff' : 'var(--ink)'
  const homeIndicator = onGlass ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.28)'

  return (
    <div style={{
      minHeight: '100vh', width: '100%', background: '#E7E4DE',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '46px 24px 72px', fontFamily: "'Schibsted Grotesk',system-ui,sans-serif",
    }}>
      {/* Header */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9, marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 9, height: 9, background: '#3A352D', transform: 'rotate(45deg)' }} />
          <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, letterSpacing: '0.34em', color: '#7C766B', textTransform: 'uppercase' }}>
            The Irreplaceable Asset
          </div>
        </div>
        <div style={{ fontSize: 13.5, color: '#A39D92', letterSpacing: '0.01em' }}>
          A daily read on the state of your mind — treat it as the asset it is.
        </div>
      </div>

      {/* Phone */}
      <div style={{
        width: 402, height: 858, borderRadius: 56, background: '#0c0c0d',
        padding: 11, boxSizing: 'border-box',
        boxShadow: '0 50px 90px -22px rgba(40,34,26,0.45), 0 0 0 1px rgba(0,0,0,0.22)',
        position: 'relative',
      }}>
        <div
          style={{
            position: 'absolute', inset: 11, borderRadius: 45, overflow: 'hidden',
            background: t.bg, fontFamily: f.main,
            ...cssVars,
          }}
        >
          {/* Dynamic Island */}
          <div style={{
            position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
            width: 122, height: 35, borderRadius: 22, background: '#000', zIndex: 60,
          }} />

          {/* Status Bar */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 54, zIndex: 55,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0 30px', color: statusColor,
          }}>
            <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: '0.02em', marginTop: 6 }}>9:41</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 6 }}>
              <svg width="18" height="11" viewBox="0 0 18 11">
                <rect x="0" y="7" width="3" height="4" rx="0.6" fill="currentColor"/>
                <rect x="4.5" y="4.6" width="3" height="6.4" rx="0.6" fill="currentColor"/>
                <rect x="9" y="2.3" width="3" height="8.7" rx="0.6" fill="currentColor"/>
                <rect x="13.5" y="0" width="3" height="11" rx="0.6" fill="currentColor"/>
              </svg>
              <svg width="24" height="11" viewBox="0 0 24 11">
                <rect x="0.5" y="0.5" width="20" height="10" rx="3" stroke="currentColor" strokeOpacity="0.4" fill="none"/>
                <rect x="2" y="2" width="16" height="7" rx="1.6" fill="currentColor"/>
                <rect x="22" y="3.6" width="1.6" height="3.8" rx="0.8" fill="currentColor" opacity="0.5"/>
              </svg>
            </div>
          </div>

          {/* Screens */}
          {tab === 'today' && (
            <TodayScreen done={done} onBegin={begin} onGoProfile={() => go('profile')} />
          )}
          {tab === 'log' && (
            <LogScreen sessions={sessions} onOpenDetail={openDetail} />
          )}
          {tab === 'profile' && (
            <ProfileScreen domains={domains} manage={MANAGE} trendLine={trendLine} trendArea={trendArea} />
          )}

          {/* Tab Bar */}
          <TabBar tab={tab} onGo={go} onGlass={onGlass} />

          {/* Home Indicator */}
          <div style={{
            position: 'absolute', bottom: 9, left: '50%', transform: 'translateX(-50%)',
            width: 134, height: 5, borderRadius: 100, background: homeIndicator, zIndex: 50,
          }} />

          {/* Check-In Overlay */}
          {ci && (
            <CheckInOverlay
              ci={ci}
              questions={QUESTIONS}
              onClose={close}
              onNext={next}
              onToggleListen={toggleListen}
              onType={onType}
              onPickScale={pickScale}
              onSetMode={setMode}
              onFinishToProfile={finishToProfile}
            />
          )}

          {/* Log Detail Overlay */}
          {detail && (
            <LogDetailOverlay detail={detail} onClose={closeDetail} />
          )}
        </div>
      </div>

      {/* Style Switcher */}
      <StyleSwitcher
        theme={theme}
        typeface={typeface}
        themeBlurb={t.blurb}
        onTheme={setTheme}
        onTypeface={setTypeface}
        fontOptions={Object.keys(FONTS)}
      />
    </div>
  )
}
