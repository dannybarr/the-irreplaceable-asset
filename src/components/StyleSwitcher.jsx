export default function StyleSwitcher({ theme, typeface, themeBlurb, onTheme, onTypeface, fontOptions }) {
  const sw = (active) => ({
    padding: '9px 20px', border: 'none', cursor: 'pointer', borderRadius: 10,
    fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, letterSpacing: '0.14em',
    textTransform: 'uppercase', transition: 'all .2s',
    background: active ? '#fff' : 'transparent',
    color: active ? '#2A251E' : '#8A857C',
    boxShadow: active ? '0 1px 3px rgba(0,0,0,0.12)' : 'none',
    fontWeight: 500,
  })

  const swFont = (active) => ({
    padding: '7px 14px', border: 'none', cursor: 'pointer', borderRadius: 8,
    fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, letterSpacing: '0.12em',
    textTransform: 'uppercase', transition: 'all .2s',
    background: active ? '#fff' : 'transparent',
    color: active ? '#2A251E' : '#8A857C',
    boxShadow: active ? '0 1px 3px rgba(0,0,0,0.12)' : 'none',
    fontWeight: 500,
  })

  return (
    <div style={{ marginTop: 34, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 13 }}>
      <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, letterSpacing: '0.28em', color: '#9A958B', textTransform: 'uppercase' }}>
        Visual direction
      </div>
      <div style={{ display: 'flex', gap: 8, background: '#DCD8D1', padding: 5, borderRadius: 14 }}>
        <button onClick={() => onTheme('earth')} style={sw(theme === 'earth')}>Earth</button>
        <button onClick={() => onTheme('alpine')} style={sw(theme === 'alpine')}>Alpine</button>
        <button onClick={() => onTheme('mist')} style={sw(theme === 'mist')}>Mist</button>
      </div>
      <div style={{ fontSize: 12.5, color: '#A39D92', maxWidth: 340, textAlign: 'center', lineHeight: 1.5 }}>
        {themeBlurb}
      </div>

      <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, letterSpacing: '0.28em', color: '#9A958B', textTransform: 'uppercase', marginTop: 8 }}>
        Typeface
      </div>
      <div style={{ display: 'flex', gap: 6, background: '#DCD8D1', padding: 5, borderRadius: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        {fontOptions.map(name => (
          <button key={name} onClick={() => onTypeface(name)} style={swFont(typeface === name)}>{name}</button>
        ))}
      </div>
    </div>
  )
}
