import Link from 'next/link'

export const homeFaqs = [
  {
    question: 'Is PomoTime free?',
    answer:
      'Yes. PomoTime is completely free to use, with no trial, no paywall and no ads in the timer.',
  },
  {
    question: 'Do I need an account to use the Pomodoro timer?',
    answer:
      'No. There is no signup or login. Open the page and press Start. Your tasks and settings are saved in your browser.',
  },
  {
    question: 'Can I change the length of focus sessions and breaks?',
    answer:
      'Yes. Open the timer settings to set your own focus, short break and long break lengths, and how many focus sessions come before a long break. The defaults are 25, 5 and 15 minutes, with a long break every 4 sessions.',
  },
  {
    question: 'What happens when a session ends?',
    answer:
      'A bell plays and the timer moves straight to the next session: a short break after a focus session, a long break after every few focus sessions, and back to focus after a break.',
  },
  {
    question: 'Where are my tasks saved?',
    answer:
      "Everything is stored locally in your browser, so nothing is sent to a server. Tasks don't sync between devices, and clearing your browser data removes them.",
  },
  {
    question: 'Can I organize tasks into separate lists?',
    answer:
      'Yes. Create workspaces (for example Work, Study and Personal), add tasks to each one, drag them into order, and check them off as you finish.',
  },
]

export function HomeContent() {
  return (
    <div className="mt-12 space-y-10 text-foreground/85 leading-relaxed">
      <section aria-labelledby="how-to-heading">
        <h2 id="how-to-heading" className="text-xl font-semibold text-foreground mb-3">
          How to use this Pomodoro timer
        </h2>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Add a task</strong> to the task list so you know exactly what you&apos;re
            working on.
          </li>
          <li>
            <strong>Press Start</strong> to begin a 25-minute focus session. Work on that one
            task until the bell rings.
          </li>
          <li>
            <strong>Take a short break</strong> of 5 minutes. The break timer starts
            automatically.
          </li>
          <li>
            <strong>Repeat.</strong> After four focus sessions, take a longer 15-minute break to
            recharge.
          </li>
          <li>
            <strong>Check off tasks</strong> as you finish them and move on to the next one.
          </li>
        </ol>
      </section>

      <section aria-labelledby="technique-heading">
        <h2 id="technique-heading" className="text-xl font-semibold text-foreground mb-3">
          What is the Pomodoro Technique?
        </h2>
        <p className="mb-3">
          The Pomodoro Technique is a time management method created by Francesco Cirillo in the
          late 1980s. You split your work into focused intervals, traditionally 25 minutes long,
          separated by short breaks. Each interval is called a &quot;pomodoro&quot;, the Italian
          word for tomato, after the tomato-shaped kitchen timer Cirillo used as a student.
        </p>
        <p>
          Working against a timer makes it easier to start, keeps distractions out, and the
          regular breaks stop you from burning out over a long day of studying or work.{' '}
          <Link href="/about" className="text-blue-600 underline hover:text-blue-800 dark:text-blue-300 dark:hover:text-blue-200">
            Learn more about the Pomodoro Technique
          </Link>
          .
        </p>
      </section>

      <section aria-labelledby="features-heading">
        <h2 id="features-heading" className="text-xl font-semibold text-foreground mb-3">
          A Pomodoro timer with a built-in task list
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Focus, short break and long break modes</strong> that switch automatically
            when each session ends.
          </li>
          <li>
            <strong>Custom timer lengths</strong> for focus sessions, breaks and the long break
            interval.
          </li>
          <li>
            <strong>Task list next to the timer</strong>, with drag-and-drop ordering and
            separate workspaces for work, study or personal projects.
          </li>
          <li>
            <strong>Private by design.</strong> No account, no tracking of your tasks: all of
            your data stays in your browser.
          </li>
          <li>
            <strong>Accurate in the background.</strong> The timer keeps correct time even when
            you switch to another tab.
          </li>
        </ul>
      </section>

      <section aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-xl font-semibold text-foreground mb-3">
          Frequently asked questions
        </h2>
        <div className="space-y-5">
          {homeFaqs.map(faq => (
            <div key={faq.question}>
              <h3 className="font-semibold text-foreground mb-1">{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
