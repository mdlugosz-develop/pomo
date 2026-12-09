'use client'

import { useState } from 'react'
import { Home, ListTodo, Info, MessageSquare, X } from 'lucide-react'
import Link from "next/link"
import Image from "next/image"
import { Workspaces } from '@/components/workspaces'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { MiniTimer } from './mini-timer'
import { ThemeToggle } from './theme-toggle'
import { drawerClasses } from '@/lib/drawer'
import { FeedbackDialog } from './feedback-dialog'

interface SidebarProps {
  /** Mobile only: whether the drawer is open */
  mobileOpen: boolean
  onClose: () => void
}

export function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname()
  const showMiniTimer = pathname !== '/'
  const [feedbackOpen, setFeedbackOpen] = useState(false)

  return (
    <aside className={drawerClasses('left', mobileOpen)} aria-label="Application navigation">
        <div className="flex items-center gap-2 mb-6">
          <Link href="/" aria-label="PomoTime home">
            <Image 
              src="/images/logo.png"
              alt=""
              width={35}
              height={35}
              priority
            />
          </Link>
          <span className="font-medium">PomoTime</span>
          <div className="ml-auto flex items-center gap-1">
            <ThemeToggle />
            <button
              type="button"
              onClick={onClose}
              className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        
        <nav className="space-y-2 mb-6" aria-label="Main Navigation">
          <Link
            href="/"
            className={cn(
              "flex items-center gap-2 px-3 py-2.5 md:py-2 text-sm hover:bg-accent rounded-md",
              pathname === "/" && "bg-accent"
            )}
            aria-current={pathname === "/" ? "page" : undefined}
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Dashboard</span>
          </Link>
          <Link
            href="/tasks"
            className={cn(
              "flex items-center gap-2 px-3 py-2.5 md:py-2 text-sm hover:bg-accent rounded-md",
              pathname === "/tasks" && "bg-accent"
            )}
            aria-current={pathname === "/tasks" ? "page" : undefined}
          >
            <ListTodo className="w-4 h-4" aria-hidden="true" />
            <span>Tasks Overview</span>
          </Link>
          <Link
            href="/about"
            className={cn(
              "flex items-center gap-2 px-3 py-2.5 md:py-2 text-sm hover:bg-accent rounded-md",
              pathname === "/about" && "bg-accent"
            )}
            aria-current={pathname === "/about" ? "page" : undefined}
          >
            <Info className="w-4 h-4" aria-hidden="true" />
            <span>About</span>
          </Link>
          <button
            type="button"
            onClick={() => setFeedbackOpen(true)}
            className="flex w-full items-center gap-2 px-3 py-2.5 md:py-2 text-sm hover:bg-accent rounded-md"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            <span>Send feedback</span>
          </button>
        </nav>

        <FeedbackDialog isOpen={feedbackOpen} onClose={() => setFeedbackOpen(false)} />

        <Workspaces />

        {showMiniTimer && (
          <div className="mt-4 p-3 border rounded-lg bg-background" aria-label="Mini timer">
            <MiniTimer />
          </div>
        )}
    </aside>
  )
}
