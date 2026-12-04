import { TimerDisplay } from '@/components/timer-display'
import { DashboardStats } from '@/components/dashboard-stats'
import { HomeContent, homeFaqs } from '@/components/home-content'
import { JsonLd } from '@/components/json-ld'

export default function Home() {
  return (
    <div className="container max-w-5xl mx-auto px-2 sm:px-4 py-4 sm:py-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "name": "PomoTime",
          "url": "https://www.pomotime.io/",
          "applicationCategory": "ProductivityApplication",
          "operatingSystem": "Any",
          "browserRequirements": "Requires JavaScript",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
          },
          "description": "A free online Pomodoro timer with a built-in task list. Focus sessions, short and long breaks, and custom timer lengths, with no signup."
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": homeFaqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
          }))
        }}
      />

      <header className="mb-5 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Pomodoro Timer</h1>
        <p className="mt-1 text-muted-foreground">
          A free online focus timer with a built-in task list. No signup needed.
        </p>
      </header>

      {/* On mobile the timer comes first; from md up the stats sit above it */}
      <div className="flex flex-col">
        <div className="order-2 md:order-1">
          <DashboardStats />
        </div>
        <div className="order-1 md:order-2 mb-6 md:mb-0">
          <TimerDisplay />
        </div>
      </div>

      <HomeContent />
    </div>
  )
}
