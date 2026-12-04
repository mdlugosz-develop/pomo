'use client'

import { ReactNode, useCallback, useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Sidebar } from '@/components/sidebar'
import { TaskPanel } from '@/components/task-panel'
import { MobileHeader } from '@/components/mobile-header'

type MobilePanel = 'nav' | 'tasks' | null

/**
 * The page frame: sidebar, content and task panel side by side on desktop.
 * On mobile the sidebar and task panel become slide-in drawers, opened from
 * a sticky header. Layout is CSS-only (md: breakpoints), so the server HTML
 * already has the right layout and nothing jumps after hydration.
 */
export function AppShell({ children }: { children: ReactNode }) {
  const [panel, setPanel] = useState<MobilePanel>(null)
  const pathname = usePathname()
  const close = useCallback(() => setPanel(null), [])

  // Close drawers on navigation
  useEffect(() => {
    setPanel(null)
  }, [pathname])

  // While a drawer is open: Escape closes it and the page behind doesn't scroll
  useEffect(() => {
    if (!panel) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanel(null)
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [panel])

  // Drawers don't exist on desktop; drop the open state if the window widens
  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px) and (min-height: 501px)')
    const onChange = () => {
      if (media.matches) setPanel(null)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      <MobileHeader onOpenNav={() => setPanel('nav')} onOpenTasks={() => setPanel('tasks')} />
      <div className="flex flex-col md:flex-row flex-1 bg-background">
        <Sidebar mobileOpen={panel === 'nav'} onClose={close} />
        <main className="flex-1 p-4 md:p-6 md:overflow-y-auto">
          {children}
        </main>
        <TaskPanel mobileOpen={panel === 'tasks'} onClose={close} />
      </div>
      <div
        className={cn(
          'fixed inset-0 z-30 bg-black/40 transition-opacity duration-300 md:hidden',
          panel ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
        onClick={close}
        aria-hidden="true"
      />
    </>
  )
}

