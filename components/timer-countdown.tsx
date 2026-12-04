import { memo } from 'react'
import { cn } from '@/lib/utils'

interface TimerCountdownProps {
  formattedTime: string
  /** 0 at the start of the session, 1 at the end */
  progress: number
  isRunning: boolean
  variant: 'focus' | 'break'
}

/**
 * The time inside a pill that slowly fills with a soft tint as the session
 * goes on. The leading edge is a gentle wave that drifts while the timer runs.
 * The width eases over 1s between ticks, so the fill moves smoothly instead of
 * stepping once a second.
 */
export const TimerCountdown = memo(function TimerCountdown({
  formattedTime,
  progress,
  isRunning,
  variant,
}: TimerCountdownProps) {
  const percent = Math.round(progress * 1000) / 10
  const showEdge = progress > 0 && progress < 1

  return (
    <div
      className={cn(
        'timer-pill relative isolate overflow-hidden text-5xl xs:text-6xl sm:text-7xl font-mono tabular-nums border-2 rounded-full px-8 sm:px-12 py-5 sm:py-8 phone-landscape:text-[min(26vh,7rem)] phone-landscape:px-[7vh] phone-landscape:py-[3vh] whitespace-nowrap',
        variant === 'break' && 'timer-pill-break',
        isRunning && 'timer-pill-running'
      )}
      aria-label={`Time remaining: ${formattedTime}`}
      role="status"
    >
      <div
        className="timer-fill absolute inset-y-0 left-0 -z-10"
        style={{ width: `${percent}%` }}
        aria-hidden="true"
      >
        <div className="timer-shimmer absolute inset-0" />
        {showEdge && (
          <svg
            className="timer-wave absolute left-full top-0 h-[200%] w-2 sm:w-3"
            viewBox="0 0 10 80"
            preserveAspectRatio="none"
          >
            {/* Four identical periods, so scrolling by half the height loops seamlessly */}
            <path d="M0 0 H4 Q8 5 4 10 T4 20 T4 30 T4 40 T4 50 T4 60 T4 70 T4 80 H0 Z" />
          </svg>
        )}
      </div>
      <span aria-hidden="true">{formattedTime}</span>
    </div>
  )
})
