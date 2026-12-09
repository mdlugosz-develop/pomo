'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { MessageSquare, ThumbsDown, ThumbsUp } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface FeedbackDialogProps {
  isOpen: boolean
  onClose: () => void
}

type Rating = 'up' | 'down' | null
type Status = 'idle' | 'sending' | 'sent' | 'error'

export function FeedbackDialog({ isOpen, onClose }: FeedbackDialogProps) {
  const pathname = usePathname()
  const [rating, setRating] = useState<Rating>(null)
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  const canSubmit = (rating !== null || message.trim() !== '') && status !== 'sending'

  function reset() {
    setRating(null)
    setMessage('')
    setWebsite('')
    setStatus('idle')
    setError('')
  }

  function handleOpenChange(open: boolean) {
    if (!open) {
      onClose()
      if (status === 'sent') reset()
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit) return
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, message, page: pathname, website }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error || 'Could not send feedback')
      }
      setStatus('sent')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Could not send feedback')
    }
  }

  const ratingButton = (value: 'up' | 'down') => {
    const Icon = value === 'up' ? ThumbsUp : ThumbsDown
    const selected = rating === value
    return (
      <button
        type="button"
        onClick={() => setRating(selected ? null : value)}
        aria-pressed={selected}
        aria-label={value === 'up' ? 'I like PomoTime' : "I don't like PomoTime"}
        className={cn(
          'flex flex-1 items-center justify-center gap-2 rounded-md border px-4 py-3 text-sm transition-colors hover:bg-accent',
          selected && 'border-primary bg-accent'
        )}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
        {value === 'up' ? 'Love it' : 'Not for me'}
      </button>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" aria-hidden="true" />
            Send feedback
          </DialogTitle>
          <DialogDescription>
            How do you like PomoTime? Tell us what you&apos;d like added or improved.
          </DialogDescription>
        </DialogHeader>

        {status === 'sent' ? (
          <div className="py-6 text-center">
            <p className="font-medium">Thanks for your feedback!</p>
            <p className="mt-1 text-sm text-muted-foreground">It helps make PomoTime better.</p>
            <Button className="mt-6" onClick={() => handleOpenChange(false)}>
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-2">
              {ratingButton('up')}
              {ratingButton('down')}
            </div>

            <label htmlFor="feedback-message" className="sr-only">
              Your suggestion
            </label>
            <textarea
              id="feedback-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What would you like added or improved? (optional)"
              maxLength={2000}
              rows={4}
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:text-sm"
            />

            {/* Honeypot for bots: hidden from people and assistive tech */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <p className="text-xs text-muted-foreground">
              Please don&apos;t include personal information.
            </p>

            {status === 'error' && (
              <p className="text-sm text-destructive" role="alert">
                {error}
              </p>
            )}

            <Button type="submit" className="w-full" disabled={!canSubmit}>
              {status === 'sending' ? 'Sending…' : 'Send feedback'}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
