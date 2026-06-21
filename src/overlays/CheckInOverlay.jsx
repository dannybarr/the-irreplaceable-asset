export default function CheckInOverlay({ ci, questions, onClose, onNext, onToggleListen, onType, onPickScale, onSetMode, onFinishToProfile }) {
  const q = questions[ci.step]
  const ans = ci.answers[ci.step]
  const total = questions.length
  const answered = q.type === 'scale'
    ? ans != null
    : ci.mode === 'voice'
      ? (typeof ans === 'string' && ans.length > 0 && !ci.listening)
      : (typeof ans === 'string' && ans.trim().length > 0)
  const last = ci.step >= total - 1

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 80, overflow: 'hidden', background: '#0e0d0c' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'var(--hero)', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.4) saturate(0.9)', transform: 'scale(1.06)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(10,9,8,0.55), rgba(10,9,8,0.86))' }} />

      {!ci.finished ? (
        <AskingState
          ci={ci} q={q} ans={ans} total={total} answered={answered} last={last}
          onClose={onClose} onNext={onNext} onToggleListen={onToggleListen}
          onType={onType} onPickScale={onPickScale} onSetMode={onSetMode}
        />
      ) : (
        <FinishedState onFinishToProfile={onFinishToProfile} onClose={onClose} />
      )}

      {/* Home indicator */}
      <div style={{ position: 'absolute', bottom: 9, left: '50%', transform: 'translateX(-50%)', width: 134, height: 5, borderRadius: 100, background: 'rgba(255,255,255,0.55)', zIndex: 90 }} />
    </div>
  )
}

function AskingState({ ci, q, ans, total, answered, last, onClose, onNext, onToggleListen, onType, onPickScale, onSetMode }) {
  const ciBarStyle = {
    width: `${Math.round((ci.step + 1) / total * 100)}%`,
    height: '100%', background: '#fff', borderRadius: 2, transition: 'width .4s',
  }
  const nextLabel = last ? 'Finish session' : 'Next'

  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', color: '#fff' }}>
      {/* Header */}
      <div style={{ padding: '60px 26px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 12, letterSpacing: '0.2em' }}>
          <span style={{ opacity: 1 }}>{String(ci.step + 1).padStart(2, '0')}</span>
          <span style={{ opacity: 0.5 }}> — {String(total).padStart(2, '0')}</span>
        </div>
        <button onClick={onClose} style={{
          background: 'rgba(255,255,255,0.14)', border: 'none', cursor: 'pointer',
          width: 34, height: 34, borderRadius: '50%', color: '#fff', fontSize: 17,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>✕</button>
      </div>

      {/* Progress bar */}
      <div style={{ height: 2, background: 'rgba(255,255,255,0.18)', margin: '18px 26px 0', borderRadius: 2, overflow: 'hidden' }}>
        <div style={ciBarStyle} />
      </div>

      {/* Question */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 30px' }}>
        <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, letterSpacing: '0.24em', color: 'var(--accent)', marginBottom: 20 }}>
          {q.domain}
        </div>
        <div style={{ fontSize: 30, fontWeight: 600, lineHeight: 1.18, letterSpacing: '-0.015em' }}>
          {q.prompt}
        </div>

        {q.type === 'scale' && (
          <ScaleInput q={q} ans={ans} onPickScale={onPickScale} />
        )}
      </div>

      {/* Input dock */}
      <div style={{ padding: '0 26px 40px' }}>
        {ci.mode === 'voice' ? (
          <VoiceMode ci={ci} ans={ans} answered={answered} nextLabel={nextLabel} onToggleListen={onToggleListen} onSetMode={onSetMode} onNext={onNext} />
        ) : (
          <TextMode ci={ci} q={q} ans={ans} answered={answered} nextLabel={nextLabel} onType={onType} onSetMode={onSetMode} onNext={onNext} />
        )}
      </div>
    </div>
  )
}

function ScaleInput({ q, ans, onPickScale }) {
  return (
    <div style={{ marginTop: 40 }}>
      <div style={{ display: 'flex', gap: 9 }}>
        {[1, 2, 3, 4, 5].map(n => (
          <button
            key={n}
            onClick={() => onPickScale(n)}
            style={{
              flex: 1, height: 54, borderRadius: 13,
              border: `1px solid ${ans === n ? '#fff' : 'rgba(255,255,255,0.25)'}`,
              cursor: 'pointer',
              background: ans === n ? '#fff' : 'rgba(255,255,255,0.06)',
              color: ans === n ? '#111' : '#fff',
              fontFamily: "'IBM Plex Mono',monospace", fontSize: 18, fontWeight: 500,
              transition: 'all .15s',
            }}
          >{n}</button>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, fontSize: 12.5, color: 'rgba(255,255,255,0.6)' }}>
        <span>{q.lo}</span><span>{q.hi}</span>
      </div>
    </div>
  )
}

function VoiceMode({ ci, ans, answered, nextLabel, onToggleListen, onSetMode, onNext }) {
  const micBg = ci.listening ? '#fff' : 'var(--accent)'
  const micFg = ci.listening ? 'var(--accent)' : '#fff'
  const micHint = ci.listening ? 'Listening…' : (typeof ans === 'string' && ans ? 'Tap to redo' : 'Tap to speak')
  const transcript = ci.mode === 'voice' && typeof ans === 'string' ? ans : ''

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
      {ci.listening && (
        <div style={{ height: 30, display: 'flex', alignItems: 'center', gap: 4 }}>
          {[0,1,2,3,4,5,6,7,8].map(i => (
            <div key={i} style={{
              width: 3, height: 30, borderRadius: 2, background: '#fff', transformOrigin: 'center',
              animation: `wv ${0.7 + (i % 3) * 0.18}s ease-in-out ${i * 0.06}s infinite`,
            }} />
          ))}
        </div>
      )}
      {transcript && (
        <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.92)', textAlign: 'center', lineHeight: 1.45, maxWidth: 300, fontStyle: 'italic' }}>
          "{transcript}"
        </div>
      )}
      <div style={{ position: 'relative' }}>
        <button
          onClick={onToggleListen}
          style={{
            position: 'relative', zIndex: 2, width: 78, height: 78, borderRadius: '50%',
            border: 'none', cursor: 'pointer', background: micBg, color: micFg,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 10px 30px -8px rgba(0,0,0,0.5)',
          }}
        >
          <svg width="22" height="30" viewBox="0 0 22 30" fill="none">
            <rect x="6" y="1.5" width="10" height="17" rx="5" fill="currentColor"/>
            <path d="M1.5 14a9.5 9.5 0 0 0 19 0M11 23.5V28.5M6 28.5h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        {ci.listening && (
          <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: '2px solid #fff', animation: 'ring 1.4s ease-out infinite' }} />
        )}
      </div>
      <div style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.62)' }}>{micHint}</div>
      <button onClick={() => onSetMode('text')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.55)', fontSize: 13, fontFamily: 'inherit', textDecoration: 'underline', textDecorationColor: 'rgba(255,255,255,0.4)', textUnderlineOffset: 3 }}>
        Type instead
      </button>
      {answered && (
        <button onClick={onNext} style={{ width: '100%', height: 52, borderRadius: 14, border: 'none', cursor: 'pointer', background: '#fff', color: '#111', fontSize: 15, fontWeight: 600, fontFamily: 'inherit', marginTop: 2 }}>
          {nextLabel}
        </button>
      )}
    </div>
  )
}

function TextMode({ ci, q, ans, answered, nextLabel, onType, onSetMode, onNext }) {
  const typed = ci.mode === 'text' ? (typeof ans === 'string' ? ans : '') : ''
  const btnBg = answered ? '#fff' : 'rgba(255,255,255,0.18)'
  const btnFg = answered ? '#111' : 'rgba(255,255,255,0.5)'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <textarea
        value={typed}
        onChange={onType}
        placeholder={q.ph}
        rows={2}
        style={{
          width: '100%', boxSizing: 'border-box',
          background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: 14, padding: '14px 16px', color: '#fff', fontSize: 16,
          fontFamily: 'inherit', resize: 'none', outline: 'none', lineHeight: 1.4,
        }}
      />
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <button onClick={() => onSetMode('voice')} style={{
          width: 52, height: 52, flexShrink: 0, borderRadius: 14,
          border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.1)',
          cursor: 'pointer', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="16" height="22" viewBox="0 0 22 30" fill="none">
            <rect x="6" y="1.5" width="10" height="17" rx="5" fill="currentColor"/>
            <path d="M1.5 14a9.5 9.5 0 0 0 19 0M11 23.5V28.5M6 28.5h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
        <button onClick={onNext} style={{
          flex: 1, height: 52, borderRadius: 14, border: 'none', cursor: 'pointer',
          background: btnBg, color: btnFg, fontSize: 15, fontWeight: 600, fontFamily: 'inherit',
        }}>{nextLabel}</button>
      </div>
    </div>
  )
}

function FinishedState({ onFinishToProfile, onClose }) {
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 36px', color: '#fff', textAlign: 'center' }}>
      <div style={{ width: 62, height: 62, background: 'var(--accent)', transform: 'rotate(45deg)', animation: 'gem .7s cubic-bezier(.2,.9,.3,1.2) both', boxShadow: '0 12px 40px -10px var(--accent)' }} />
      <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, letterSpacing: '0.26em', color: 'rgba(255,255,255,0.7)', marginTop: 42 }}>SESSION LOGGED</div>
      <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 64, fontWeight: 500, marginTop: 10, lineHeight: 1 }}>
        78<span style={{ fontSize: 20, color: 'var(--accent)', fontWeight: 600, marginLeft: 8 }}>▲ 3</span>
      </div>
      <div style={{ fontSize: 17, lineHeight: 1.5, marginTop: 20, opacity: 0.92, maxWidth: 300 }}>
        Energy and agency are trending up. Your morning is your sharpest asset — protect it.
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 11, width: '100%', marginTop: 42 }}>
        <button onClick={onFinishToProfile} style={{ height: 52, borderRadius: 14, border: 'none', cursor: 'pointer', background: '#fff', color: '#111', fontSize: 15, fontWeight: 600, fontFamily: 'inherit' }}>
          See today's read
        </button>
        <button onClick={onClose} style={{ height: 52, borderRadius: 14, border: '1px solid rgba(255,255,255,0.25)', cursor: 'pointer', background: 'none', color: '#fff', fontSize: 15, fontWeight: 600, fontFamily: 'inherit' }}>
          Done
        </button>
      </div>
    </div>
  )
}
