import Link from "next/link";
import { pythonLessons } from "@/data/pythonLessons";

export const metadata = {
  title: "Python — CodingBanana",
  description: "Learn Python from scratch — printing, variables, loops, functions, and more.",
};

export default function PythonIndexPage() {
  return (
    <div className="max-w-3xl mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-[#64748b] mb-6">
        <Link href="/" className="text-[#6367ff] font-semibold hover:underline">
          Tutorial
        </Link>
        <span className="text-[#e5e7eb]">›</span>
        <span>Python</span>
      </nav>

      {/* Header */}
      <span className="inline-block bg-emerald-500/10 text-emerald-600 text-[0.72rem] font-bold tracking-[0.08em] uppercase px-3 py-1 rounded-full mb-4">
        Python
      </span>
      <h1 className="text-[clamp(1.6rem,4vw,2.2rem)] font-black text-[#0f172a] leading-tight tracking-tight mb-4">
        Python
      </h1>
      <p className="text-[0.95rem] leading-[1.8] text-[#374151] mb-10">
        Learn Python from scratch the right way — step by step, with real
        projects woven throughout. No direction-less tutorials, no skipping ahead.
        Just clear lessons that build on each other.
      </p>

      {/* Lesson list */}
      <div className="space-y-3">
        {pythonLessons.map((lesson, index) => (
          <Link
            key={lesson.slug}
            href={`/python/${lesson.slug}`}
            className="group flex items-start gap-5 bg-white rounded-[14px] border-[1.5px] border-[#e5e7eb] p-5 shadow-[0_4px_12px_rgba(0,0,0,0.05)] hover:border-emerald-400 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(16,185,129,0.12)] transition-all duration-200"
          >
            <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 text-sm font-extrabold">
              {index + 1}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-extrabold text-[#0f172a] group-hover:text-emerald-600 transition-colors duration-200">
                  {lesson.title}
                </h3>
                <span className="shrink-0 text-[0.7rem] font-bold text-[#64748b]">
                  {lesson.readTime}
                </span>
              </div>
              <p className="text-sm text-[#64748b] leading-relaxed mt-1">
                {lesson.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
