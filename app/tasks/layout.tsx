import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tasks Management | PomoTime",
  description: "Manage your tasks efficiently with PomoTime. Create, organize, and track your tasks using the Pomodoro technique for maximum productivity.",
  // The task list lives only in each visitor's browser, so to a crawler this
  // page is empty. Keep it out of the index but let links be followed.
  robots: { index: false, follow: true },
  openGraph: {
    title: "Tasks Management | PomoTime",
    description: "Manage your tasks efficiently with PomoTime",
  }
};

export default function TasksLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children;
} 