"use client"

import { Brain, Coffee, Clock } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { TimerMode } from '@/hooks/use-timer'
import { TimerSettingsDialog } from '@/components/timer-settings-dialog'
import { TimerCountdown } from '@/components/timer-countdown'
import { useTimerContext } from '@/contexts/timer-context'

export function TimerDisplay() {
  const { 
    mode, 
    formattedTime, 
    progress,
    isRunning,
    settings,
    actions: { switchMode, toggleTimer, resetTimer, updateSettings }
  } = useTimerContext()

  const modes = [
    { id: "focus" as TimerMode, label: "Focus", icon: Brain },
    { id: "shortBreak" as TimerMode, label: "Short Break", icon: Coffee },
    { id: "longBreak" as TimerMode, label: "Long Break", icon: Clock },
   ]

  return (
    <section
      aria-labelledby="timer-heading"
      // Phone in landscape: a clean full-screen timer with nothing else around it
      className="timer-focus-view phone-landscape:fixed phone-landscape:inset-0 phone-landscape:z-30 phone-landscape:flex phone-landscape:items-center phone-landscape:justify-center phone-landscape:bg-background phone-landscape:px-6"
    >
      <h2 id="timer-heading" className="text-xl font-semibold mb-4 phone-landscape:sr-only">Pomodoro Timer</h2>
      <Card className="w-full min-w-0 phone-landscape:w-auto phone-landscape:border-0 phone-landscape:bg-transparent phone-landscape:shadow-none">
        <CardContent className="px-3 pt-5 pb-5 sm:p-6 overflow-hidden phone-landscape:p-0">
          {/* Timer Mode Selection */}
          <nav aria-label="Timer modes" className="flex flex-wrap justify-center gap-1 sm:gap-2 mb-6 sm:mb-8 px-1 sm:px-2 phone-landscape:mb-[4vh]">
            {modes.map((modeOption) => (
              <Button
                key={modeOption.id}
                variant={mode === modeOption.id ? "default" : "ghost"}
                className="gap-1.5 sm:gap-2 whitespace-nowrap text-sm px-3"
                onClick={() => switchMode(modeOption.id)}
                aria-pressed={mode === modeOption.id}
                aria-label={`${modeOption.label} mode`}
              >
                <modeOption.icon className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                <span className="hidden xs:inline">{modeOption.label}</span>
                <span className="xs:hidden">
                  {modeOption.id === 'focus' ? 'Focus' : 
                   modeOption.id === 'shortBreak' ? 'Short' : 'Long'}
                </span>
              </Button>
            ))}
          </nav>

          {/* Timer Display */}
          <div className="flex justify-center mb-6 sm:mb-8 phone-landscape:mb-[4vh]" aria-live="polite" role="timer">
            <TimerCountdown
              formattedTime={formattedTime}
              progress={progress}
              isRunning={isRunning}
              variant={mode === 'focus' ? 'focus' : 'break'}
            />
          </div>

          {/* Timer Controls */}
          <div className="flex justify-center gap-2" role="group" aria-label="Timer controls">
            <Button 
              variant="outline" 
              size="icon"
              onClick={toggleTimer}
              aria-label={isRunning ? "Stop timer" : "Start timer"}
              className="h-12 w-12"
            >
              {isRunning ? <StopIcon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" /> : <PlayIcon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />}
            </Button>
            <Button 
              variant="outline" 
              size="icon"
              onClick={() => resetTimer()}
              aria-label="Reset timer"
              className="h-12 w-12"
            >
              <RefreshCcw className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </Button>
            <TimerSettingsDialog 
              settings={settings}
              onSave={updateSettings}
            />
          </div>
        </CardContent>
      </Card>
    </section>
  )
}

// Simple icon components to match the design
function PlayIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  )
}

function StopIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="6" y="6" width="12" height="12" />
    </svg>
  )
}

function RefreshCcw(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3 2v6h6" />
      <path d="M21 12A9 9 0 0 0 6 5.3L3 8" />
      <path d="M21 22v-6h-6" />
      <path d="M3 12a9 9 0 0 0 15 6.7l3-2.7" />
    </svg>
  )
}


