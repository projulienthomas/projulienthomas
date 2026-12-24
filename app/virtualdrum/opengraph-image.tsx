import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import { AVAILABILITY, PLAY_STORE_LIVE } from './shared'

export const alt = `virtualdrum — a drum machine to play along with, free on ${AVAILABILITY}`
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function OpenGraphImage() {
  const [icon, hero] = await Promise.all([
    readFile(
      path.join(process.cwd(), 'app', '(site)', 'virtualdrum', 'icon.png'),
    ),
    readFile(path.join(process.cwd(), 'public', 'virtualdrum', 'hero.jpg')),
  ])
  const iconSource = `data:image/png;base64,${icon.toString('base64')}`
  const heroSource = `data:image/jpeg;base64,${hero.toString('base64')}`

  return new ImageResponse(
    <div
      style={{
        background: '#080B10',
        color: '#ffffff',
        display: 'flex',
        fontFamily: 'Arial, sans-serif',
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
        width: '100%',
      }}
    >
      <img
        alt=""
        height={630}
        src={heroSource}
        style={{ position: 'absolute', right: 0, top: 0 }}
        width={680}
      />
      <div
        style={{
          background:
            'linear-gradient(90deg, #080B10 0%, #080B10 44%, rgba(8, 11, 16, 0.6) 62%, rgba(8, 11, 16, 0) 80%)',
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
            <span>virtual</span>
            <span style={{ color: '#0485F7' }}>drum</span>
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
            <span>A drummer to</span>
            <span>play along with.</span>
          </div>
          <span
            style={{
              color: '#A3AAB5',
              fontSize: 27,
              lineHeight: 1.35,
              marginTop: 28,
            }}
          >
            38 grooves, real drum sounds, tap tempo.
          </span>
        </div>

        <div style={{ alignItems: 'center', display: 'flex' }}>
          <span
            style={{
              background: '#0485F7',
              borderRadius: 999,
              color: '#FFFFFF',
              fontSize: 21,
              fontWeight: 700,
              padding: '13px 22px',
            }}
          >
            {PLAY_STORE_LIVE ? 'Free on iOS and Android' : 'Free on iPhone'}
          </span>
          <span style={{ color: '#7D8590', fontSize: 19, marginLeft: 20 }}>
            No ads · Offline
          </span>
        </div>
      </div>
    </div>,
    size,
  )
}
