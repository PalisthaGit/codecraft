import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { loadHtmlContent } from "@/lib/loadHtmlContent";
import { pythonLessons } from "@/data/pythonLessons";
import { getContentMeta, getPrevContent, getNextContent, contentRegistry } from "@/lib/contentRegistry";
import ContentNavigation from "@/components/tutorial/ContentNavigation";
import HtmlContentRenderer from "@/components/ui/HtmlContentRenderer";
import ArticleFeedback from "@/components/tutorial/ArticleFeedback";
import TocPanel from "@/components/tutorial/TocPanel";
import { extractHeadings } from "@/lib/extractHeadings";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return contentRegistry.python.lessons.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = pythonLessons.find((l) => l.slug === slug);

  if (!lesson) {
    return { title: "Lesson Not Found | CodingBanana" };
  }

  return {
    title: `${lesson.title} | Python Tutorial | CodingBanana`,
    description: lesson.description,
    openGraph: {
      title: `${lesson.title} | CodingBanana`,
      description: lesson.description,
      url: `https://www.codingbanana.com/python/${lesson.slug}`,
      siteName: "CodingBanana",
      type: "article",
    },
    twitter: {
      card: "summary",
      title: `${lesson.title} | CodingBanana`,
      description: lesson.description,
    },
    alternates: {
      canonical: `https://www.codingbanana.com/python/${lesson.slug}`,
    },
  };
}

export default async function PythonLessonPage({ params }: Props) {
  const { slug } = await params;
  const meta = getContentMeta("python", slug);
  if (!meta) notFound();

  const html = loadHtmlContent("python", slug);
  if (!html) notFound();

  const prev = getPrevContent("python", slug);
  const next = getNextContent("python", slug);
  const headings = extractHeadings(html);

  return (
    <>
    <TocPanel headings={headings} />
    <article className="max-w-3xl mx-auto">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-[#64748b] mb-6">
        <Link href="/" className="text-[#6367ff] font-semibold hover:underline">
          Tutorial
        </Link>
        <span className="text-[#e5e7eb]">›</span>
        <Link href="/python" className="text-[#6367ff] font-semibold hover:underline">
          Python
        </Link>
        <span className="text-[#e5e7eb]">›</span>
        <span>{meta.title}</span>
      </nav>

      <span className="inline-block bg-emerald-500/10 text-emerald-600 text-[0.72rem] font-bold tracking-[0.08em] uppercase px-3 py-1 rounded-full mb-4">
        Python
      </span>

      <h1 className="text-[clamp(1.6rem,4vw,2.2rem)] font-black text-[#0f172a] leading-tight tracking-tight mb-4">
        {meta.title}
      </h1>

      <div className="flex items-center gap-4 flex-wrap text-xs text-[#64748b] font-semibold mb-8">
        <span>⏱ {meta.readTime}</span>
        <span>📖 {meta.difficulty}</span>
      </div>

      <HtmlContentRenderer html={html} />

      <div className="h-px bg-[#e5e7eb] mt-10" />

      <ArticleFeedback />

      <ContentNavigation basePath="/python" prev={prev} next={next} />
    </article>
    </>
  );
}
