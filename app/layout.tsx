import type { Metadata } from "next";
import "./globals.css";
import { WorkspaceProvider } from '@/contexts/workspace-context'
import { Sidebar } from '@/components/sidebar'
import { TaskPanel } from '@/components/task-panel'
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { TimerProvider } from '@/contexts/timer-context'
import { ThemeProvider, themeInitScript } from '@/contexts/theme-context'
import Link from 'next/link'


export const metadata: Metadata = {
  metadataBase: new URL("https://www.pomotime.io"),
  alternates: { canonical: "./" },
  applicationName: "PomoTime",
  title: "Pomodoro Timer with Task List – Free, No Signup | PomoTime",
  description: "Free online Pomodoro timer with a built-in task list. 25-minute focus sessions, short and long breaks, and custom timer lengths. No account or signup needed.",
  authors: [{ name: "PomoTime Team" }],
  creator: "PomoTime",
  publisher: "PomoTime",
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  // og:image and twitter:image come from app/opengraph-image.tsx
  openGraph: {
    title: "Pomodoro Timer with Task List – Free, No Signup | PomoTime",
    description: "Free online Pomodoro timer with a built-in task list. Focus sessions, breaks and custom timer lengths, with no signup.",
    url: "https://www.pomotime.io",
    siteName: "PomoTime",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pomodoro Timer with Task List – Free, No Signup | PomoTime",
    description: "Free online Pomodoro timer with a built-in task list. No signup needed.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Sets the dark class before first paint; see contexts/theme-context.tsx */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/images/logo.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#ffffff" />
        <link rel="apple-touch-icon" href="/images/logo.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "PomoTime",
              url: "https://www.pomotime.io/",
            }),
          }}
        />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body className="flex flex-col min-h-screen">
        <ThemeProvider>
          <TimerProvider>
            <WorkspaceProvider>
                <SpeedInsights />
                <Analytics />
                <div className="flex flex-col md:flex-row flex-1 bg-background">
                  <Sidebar />
                  <main className="flex-1 p-4 md:p-6 overflow-y-auto">
                      {children}
                  </main>
                  <TaskPanel />
                </div>
            </WorkspaceProvider>
          </TimerProvider>
        </ThemeProvider>

        <footer className="text-center p-3 md:p-4 text-xs md:text-sm text-muted-foreground mt-auto" role="contentinfo">
          <div className="flex justify-center gap-2 md:gap-4">
            <nav aria-label="Legal pages">
              <ul className="flex gap-2 md:gap-4">
                <li>
                  <Link href="/privacy" className="hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-foreground">
                    Terms of Use
                  </Link>
                </li>
                <li>
                  <Link href="/sitemap.xml" className="hover:text-foreground">
                    Sitemap
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
          <p className="mt-1 md:mt-2">
            <small>&copy; {new Date().getFullYear()} PomoTime. All rights reserved.</small>
          </p>
        </footer>
      </body>
    </html>
  )
}
