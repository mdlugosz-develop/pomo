'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ClipboardList, Menu } from 'lucide-react'
import { useWorkspace } from '@/contexts/workspace-context'
import { useTimerContext } from '@/contexts/timer-context'

interface MobileHeaderProps {
  onOpenNav: () => void
  onOpenTasks: () => void
}

/** Sticky top bar shown below the md breakpoint, in place of the sidebar and task panel. */
export function MobileHeader({ onOpenNav, onOpenTasks }: MobileHeaderProps) {
  const pathname = usePathname()
  const { tasks, currentWorkspace } = useWorkspace()
  const { formattedTime, isRunning } = useTimerContext()

  const pendingCount = tasks.filter(
    task => task.workspace_id === currentWorkspace?.id && task.status !== 'completed'
  ).length
  // Away from the dashboard, keep a running session in view
  const showTime = isRunning && pathname !== '/'

  return (
    <header className="md:hidden sticky top-0 z-20 flex h-14 items-center gap-1 border-b bg-background/90 px-2 backdrop-blur">
      <button
        type="button"
        onClick={onOpenNav}
        className="grid h-10 w-10 place-items-center rounded-md hover:bg-accent"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      <Link href="/" className="flex items-center gap-2 font-medium" aria-label="PomoTime home">
        <Image src="/images/logo.png" alt="" width={26} height={26} />
        <span>PomoTime</span>
      </Link>

      <div className="ml-auto flex items-center gap-1">
        {showTime && (
          <Link
            href="/"
            className="rounded-full border px-3 py-1 font-mono text-sm tabular-nums"
            aria-label={`Timer running, ${formattedTime} left. Go to timer`}
          >
            {formattedTime}
          </Link>
        )}
        <button
          type="button"
          onClick={onOpenTasks}
          className="relative grid h-10 w-10 place-items-center rounded-md hover:bg-accent"
          aria-label={`Open tasks${pendingCount ? ` (${pendingCount} pending)` : ''}`}
        >
          <ClipboardList className="h-5 w-5" aria-hidden="true" />
          {pendingCount > 0 && (
            <span
              className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-medium leading-none text-primary-foreground"
              aria-hidden="true"
            >
              {pendingCount > 99 ? '99+' : pendingCount}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
