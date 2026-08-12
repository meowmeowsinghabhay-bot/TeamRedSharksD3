import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-app edu-pattern">
      <header className="border-b border-app bg-app-card/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-lg font-bold text-white">
              IC
            </div>
            <span className="font-display text-xl font-semibold text-app">IntelliClassroom</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-16">
        <section className="text-center">
          <p className="mb-4 inline-block rounded-full bg-accent-soft px-4 py-1.5 text-sm font-medium text-brand-700 dark:text-brand-300">
            Multilingual · Real-time · AI-powered
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight text-app md:text-5xl">
            Every lecture, understood
            <br />
            <span className="text-accent">in every language</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-app-muted">
            IntelliClassroom captures live lectures, translates them instantly, and turns them into
            notes, mindmaps, exam prep, and more — built for classrooms, not chatbots.
          </p>
        </section>

        <section className="mt-16 grid gap-6 md:grid-cols-3">
          {[
            { title: "Live Captions", desc: "Real-time transcription with instant translation into Hindi, Bangla, Arabic, and more." },
            { title: "Smart Notes", desc: "AI-generated class notes, mindmaps, timelines, and revision sheets from every lecture." },
            { title: "Learn & Test", desc: "Explain-back quizzes, exam questions, and a lecture-grounded Q&A assistant." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-app bg-app-card p-6 shadow-card dark:shadow-card-dark">
              <h3 className="font-display text-lg font-semibold text-app">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-app-muted">{f.desc}</p>
            </div>
          ))}
        </section>

        <section className="mt-20">
          <h2 className="text-center font-display text-2xl font-semibold text-app">Choose your portal</h2>
          <p className="mt-2 text-center text-app-muted">Sign in to start learning or teaching</p>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <Link
              href="/login/student"
              className="group rounded-2xl border-2 border-app bg-app-card p-8 shadow-card transition hover:border-brand-500 hover:shadow-lg dark:shadow-card-dark"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100 text-2xl dark:bg-brand-900/40">
                📚
              </div>
              <h3 className="font-display text-xl font-semibold text-app group-hover:text-brand-600">
                Student Login
              </h3>
              <p className="mt-2 text-sm text-app-muted">
                Access live translated captions, class notes, revision materials, and study tools.
              </p>
              <span className="mt-4 inline-block text-sm font-medium text-brand-600">
                Enter classroom →
              </span>
            </Link>

            <Link
              href="/login/teacher"
              className="group rounded-2xl border-2 border-app bg-app-card p-8 shadow-card transition hover:border-brand-500 hover:shadow-lg dark:shadow-card-dark"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-2xl dark:bg-amber-900/30">
                🎓
              </div>
              <h3 className="font-display text-xl font-semibold text-app group-hover:text-brand-600">
                Teacher Login
              </h3>
              <p className="mt-2 text-sm text-app-muted">
                Record lectures, capture boards, and generate AI-powered materials for your class.
              </p>
              <span className="mt-4 inline-block text-sm font-medium text-brand-600">
                Start teaching →
              </span>
            </Link>
          </div>
        </section>
      </main>

      <footer className="mt-20 border-t border-app py-8 text-center text-sm text-app-muted">
        IntelliClassroom — Hackathon Prototype
      </footer>
    </div>
  );
}
