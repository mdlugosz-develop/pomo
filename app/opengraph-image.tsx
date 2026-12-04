import { ImageResponse } from 'next/og'

export const alt = 'PomoTime: free Pomodoro timer with a task list'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '80px 96px',
          background: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 620 }}>
          <div style={{ fontSize: 40, fontWeight: 600, color: '#2563eb' }}>PomoTime</div>
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              color: '#111827',
              lineHeight: 1.05,
              marginTop: 24,
            }}
          >
            Pomodoro Timer
          </div>
          <div style={{ fontSize: 36, color: '#4b5563', marginTop: 24, lineHeight: 1.3 }}>
            Free focus timer with a built-in task list. No signup.
          </div>
        </div>
        <div
          style={{
            width: 360,
            height: 360,
            borderRadius: '50%',
            border: '16px solid #2563eb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 96,
            fontWeight: 700,
            color: '#111827',
          }}
        >
          25:00
        </div>
      </div>
    ),
    size
  )
}
