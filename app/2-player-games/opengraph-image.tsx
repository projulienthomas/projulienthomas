import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import { GAME_COUNT, OG_IMAGE_ALT, STORES_LIVE } from './shared'

export const alt = OG_IMAGE_ALT
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

// The app's identity: a pale field, persimmon for the near player (one pip), indigo for the far
// player (two bars). Colors sampled from the app icon.
const BACKGROUND = '#D6E3DC'
const FIELD = '#EEF4F0'
const FOREGROUND = '#171B26'
const MUTED = '#4D5A55'
const PERSIMMON = '#D0360A'
const INDIGO = '#2F2FA6'
const MARK = '#F6F8F5'
const PHONE = '#171B26'

const PHONE_WIDTH = 290
const PHONE_HEIGHT = 560
const HUD_HEIGHT = 64

export default async function OpenGraphImage() {
  const icon = await readFile(
    path.join(process.cwd(), 'app', '(site)', '2-player-games', 'icon.png'),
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
      {/* The phone lying between the two players: indigo end on top, persimmon end below. */}
      <div
        style={{
          background: PHONE,
          borderRadius: 46,
          display: 'flex',
          height: PHONE_HEIGHT,
          padding: 12,
          position: 'absolute',
          right: 110,
          top: (size.height - PHONE_HEIGHT) / 2,
          width: PHONE_WIDTH,
        }}
      >
        <div
          style={{
            background: FIELD,
            borderRadius: 34,
            display: 'flex',
            flexDirection: 'column',
            flexGrow: 1,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              alignItems: 'center',
              background: INDIGO,
              display: 'flex',
              flexDirection: 'column',
              height: HUD_HEIGHT,
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                background: MARK,
                borderRadius: 4,
                display: 'flex',
                height: 8,
                width: 44,
              }}
            />
            <div
              style={{
                background: MARK,
                borderRadius: 4,
                display: 'flex',
                height: 8,
                marginTop: 8,
                width: 44,
              }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flexGrow: 1,
              justifyContent: 'space-between',
              padding: '26px 0',
              position: 'relative',
            }}
          >
            <div
              style={{
                background: '#C3D2CA',
                display: 'flex',
                height: 3,
                left: 0,
                position: 'absolute',
                top: '50%',
                width: '100%',
              }}
            />
            <div
              style={{
                background: INDIGO,
                borderRadius: 30,
                display: 'flex',
                height: 60,
                marginLeft: 130,
                width: 60,
              }}
            />
            <div
              style={{
                background: FOREGROUND,
                borderRadius: 17,
                display: 'flex',
                height: 34,
                marginLeft: 92,
                width: 34,
              }}
            />
            <div
              style={{
                background: PERSIMMON,
                borderRadius: 30,
                display: 'flex',
                height: 60,
                marginLeft: 66,
                width: 60,
              }}
            />
          </div>

          <div
            style={{
              alignItems: 'center',
              background: PERSIMMON,
              display: 'flex',
              height: HUD_HEIGHT,
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                background: MARK,
                borderRadius: 11,
                display: 'flex',
                height: 22,
                width: 22,
              }}
            />
          </div>
        </div>
      </div>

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
            <span>2 Player</span>
            <span style={{ color: PERSIMMON, marginLeft: 9 }}>Games</span>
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
            <span>Two players.</span>
            <span>One phone.</span>
          </div>
          <span
            style={{
              color: MUTED,
              fontSize: 27,
              lineHeight: 1.35,
              marginTop: 28,
            }}
          >
            {GAME_COUNT} mini-games to play face to face.
          </span>
        </div>

        <div style={{ alignItems: 'center', display: 'flex' }}>
          <span
            style={{
              background: INDIGO,
              borderRadius: 999,
              color: '#FFFFFF',
              fontSize: 21,
              fontWeight: 700,
              padding: '13px 22px',
            }}
          >
            {STORES_LIVE ? 'On the App Store' : 'Coming soon to iPhone'}
          </span>
          <span style={{ color: MUTED, fontSize: 19, marginLeft: 20 }}>
            No ads · Offline
          </span>
        </div>
      </div>
    </div>,
    size,
  )
}
