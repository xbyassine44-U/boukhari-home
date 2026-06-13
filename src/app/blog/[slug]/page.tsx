import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blogPosts";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title + " | BOUKHARI HOME",
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const lines = post.content.split("\n").filter(Boolean);
  let inList = false;

  return (
    <section className="relative py-28 lg:py-40" dir="rtl">
      <div className="absolute inset-0 bg-gradient-to-b from-offwhite via-offwhite-200/30 to-offwhite" />
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-sage hover:text-sage-200 transition-colors mb-12"
        >
          ← العودة إلى المدونة
        </Link>

        <article>
          <header className="mb-12">
            <time className="text-xs text-sage-200 font-medium tracking-wider uppercase">
              {new Date(post.date).toLocaleDateString("ar-MA", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold mt-5 text-charcoal tracking-tight leading-relaxed">
              {post.title}
            </h1>
          </header>

          <div className="prose prose-lg max-w-none">
            {lines.map((line, i) => {
              if (line.startsWith("# ")) {
                inList = false;
                return (
                  <h1 key={i} className="text-2xl font-semibold mt-10 mb-4 text-charcoal">
                    {line.replace("# ", "")}
                  </h1>
                );
              }
              if (line.startsWith("## ")) {
                inList = false;
                return (
                  <h2 key={i} className="text-xl font-semibold mt-8 mb-3 text-charcoal/90">
                    {line.replace("## ", "")}
                  </h2>
                );
              }
              if (line.startsWith("### ")) {
                inList = false;
                return (
                  <h3 key={i} className="text-lg font-semibold mt-6 mb-2 text-charcoal/80">
                    {line.replace("### ", "")}
                  </h3>
                );
              }
              if (line.startsWith("- ")) {
                inList = true;
                return (
                  <li key={i} className="text-charcoal/60 font-light leading-relaxed mr-6 mb-1 list-disc">
                    {line.replace("- ", "")}
                  </li>
                );
              }
              if (line.startsWith("1. ") || line.startsWith("2. ") || line.startsWith("3. ") || line.startsWith("4. ") || line.startsWith("5. ") || line.startsWith("6. ") || line.startsWith("7. ")) {
                inList = false;
                const match = line.match(/^\d+\.\s+(.+)$/);
                return (
                  <p key={i} className="text-charcoal/60 font-light leading-relaxed mb-3">
                    <strong className="text-charcoal/80">{line.match(/^\d+\.\s+/)?.[0]}</strong>
                    {match?.[1] || line.replace(/^\d+\.\s+/, "")}
                  </p>
                );
              }
              if (line.startsWith("**") && line.endsWith("**")) {
                inList = false;
                return (
                  <p key={i} className="text-charcoal/70 font-semibold leading-relaxed mb-3 text-lg">
                    {line.replace(/\*\*/g, "")}
                  </p>
                );
              }
              if (line === "---") {
                inList = false;
                return <hr key={i} className="my-10 border-sage/10" />;
              }
              if (line.trim() === "") {
                inList = false;
                return <div key={i} className="h-4" />;
              }
              inList = false;
              return (
                <p key={i} className="text-charcoal/60 font-light leading-relaxed mb-3">
                  {line}
                </p>
              );
            })}
          </div>
        </article>

        <div className="mt-16 pt-10 border-t border-sage/10 text-center">
          <p className="text-charcoal/50 text-sm mb-6">
            شديتي الفايدة من هاد المقال؟ شاركو مع صحابك
          </p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-sage hover:text-sage-200 transition-colors"
          >
            ← شوف جميع المقالات
          </Link>
        </div>
      </div>
    </section>
  );
}
