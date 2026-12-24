import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'

export const alt =
  'chordsheet — chords and lyrics for guitarists, free on iPhone'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

// The app's "brass" identity (chordsheet src/components/native/colors.ts).
const BACKGROUND = '#0F0B09'
const SURFACE = '#1B1613'
const FOREGROUND = '#F5F1E9'
const MUTED = '#B2A99D'
const ACCENT = '#EDB24D'
const ACCENT_FOREGROUND = '#1C140C'
const BORDER = '#352F2A'

// Public-domain lyrics (John Newton, 1779), chords as harmonized in the app's catalog.
const sheet: Array<Array<{ chord?: string; text: string }>> = [
  [
    { text: 'A' },
    { chord: 'G', text: 'mazing ' },
    { chord: 'G7', text: 'grace! How ' },
    { chord: 'C', text: 'sweet the ' },
    { chord: 'G', text: 'sound' },
  ],
  [{ text: 'That saved a wretch like ' }, { chord: 'D', text: 'me!' }],
  [
    { text: 'I ' },
    { chord: 'G', text: 'once was ' },
    { chord: 'G7', text: 'lost, but ' },
    { chord: 'C', text: 'now am ' },
    { chord: 'G', text: 'found,' },
  ],
]

export default async function OpenGraphImage() {
  const icon = await readFile(
    path.join(process.cwd(), 'app', '(site)', 'chordsheet', 'icon.png'),
  )
  const iconSource = `data:image/png;base64,${icon.toString('base64')}`

  return new ImageResponse(
    <div
      style={{
        background: BACKGROUND,
        color: FOREGROUND,
        display: 'flex',
        fontFamily: 'Arial, sans-serif',
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
        width: '100%',
      }}
    >
      <div
        style={{
          background: SURFACE,
          border: `1px solid ${BORDER}`,
          borderRadius: 28,
          display: 'flex',
          flexDirection: 'column',
          padding: '40px 44px',
          position: 'absolute',
          right: -40,
          top: 96,
          width: 560,
        }}
      >
        {sheet.map((line, lineIndex) => (
          <div
            key={lineIndex}
            style={{
              display: 'flex',
              marginTop: lineIndex === 0 ? 0 : 26,
            }}
          >
            {line.map((segment, segmentIndex) => (
              <div
                key={segmentIndex}
                style={{ display: 'flex', flexDirection: 'column' }}
              >
                <span
                  style={{
                    color: ACCENT,
                    fontFamily: 'monospace',
                    fontSize: 24,
                    fontWeight: 700,
                    height: 30,
                  }}
                >
                  {segment.chord ?? ''}
                </span>
                <span
                  style={{ color: FOREGROUND, fontSize: 26, whiteSpace: 'pre' }}
                >
                  {segment.text}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div
        style={{
          background: `linear-gradient(90deg, ${BACKGROUND} 0%, ${BACKGROUND} 52%, rgba(15, 11, 9, 0.5) 66%, rgba(15, 11, 9, 0) 78%)`,
          display: 'flex',
          height: '100%',
          left: 0,
          position: 'absolute',
          top: 0,
          width: '100%',
        }}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '52px 64px',
          position: 'relative',
          width: 720,
        }}
      >
        <div style={{ alignItems: 'center', display: 'flex' }}>
          <img
            alt=""
            height={72}
            src={iconSource}
            style={{ borderRadius: 18 }}
            width={72}
          />
          <span
            style={{
              display: 'flex',
              fontSize: 30,
              fontWeight: 700,
              marginLeft: 20,
            }}
          >
            <span>chord</span>
            <span style={{ color: ACCENT }}>sheet</span>
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: '-3px',
              lineHeight: 1,
            }}
          >
            <span>Every chord,</span>
            <span>right on the word.</span>
          </div>
          <span
            style={{
              color: MUTED,
              fontSize: 27,
              lineHeight: 1.35,
              marginTop: 28,
            }}
          >
            Transpose, capo, auto-scroll, a drum groove.
          </span>
        </div>

        <div style={{ alignItems: 'center', display: 'flex' }}>
          <span
            style={{
              background: ACCENT,
              borderRadius: 999,
              color: ACCENT_FOREGROUND,
              fontSize: 21,
              fontWeight: 700,
              padding: '13px 22px',
            }}
          >
            Free on iPhone
          </span>
          <span style={{ color: '#8A8178', fontSize: 19, marginLeft: 20 }}>
            No ads · Offline
          </span>
        </div>
      </div>
    </div>,
    size,
  )
}
