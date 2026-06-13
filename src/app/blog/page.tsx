import Link from "next/link";
import { blogPosts } from "@/data/blogPosts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "مدونة المطابخ المجهزة | BOUKHARI HOME — نصائح وأفكار لتطوان والمغرب",
  description:
    "اكتشف أحدث المقالات والنصائح حول المطابخ المجهزة وتصميم الديكور الداخلي في تطوان والمغرب. نصائح عملية، أفكار عصرية، وأدلة شراء كاملة.",
  openGraph: {
    title: "مدونة المطابخ المجهزة | BOUKHARI HOME",
    description:
      "نصائح وأفكار حول المطابخ المجهزة وتصميم الديكور الداخلي في تطوان والمغرب.",
  },
};

export default function BlogPage() {
  return (
    <>
      <section className="relative py-28 lg:py-40">
        <div className="absolute inset-0 bg-gradient-to-b from-offwhite via-offwhite-200/30 to-offwhite" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-xs tracking-[0.3em] uppercase text-sage-200 font-medium">
              — المدونة —
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold mt-5 mb-5 text-charcoal tracking-tight">
              نصائح وأفكار لـ <span className="text-sage">مطبخك</span>
            </h1>
            <p className="text-charcoal/50 text-lg font-light leading-relaxed">
              كل ما تحتاج معرفته عن المطابخ المجهزة وتصميم الديكور الداخلي فمدينة تطوان والمغرب
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="eco-card eco-card-hover group overflow-hidden"
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-sage-100/40 to-sage/20 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-sage text-6xl opacity-30 group-hover:scale-110 transition-transform duration-700">
                    🍽️
                  </div>
                </div>
                <div className="p-6 lg:p-8">
                  <time className="text-xs text-sage-200 font-medium tracking-wider uppercase">
                    {new Date(post.date).toLocaleDateString("ar-MA", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <h2 className="text-lg font-semibold mt-3 mb-3 text-charcoal group-hover:text-sage transition-colors leading-relaxed">
                    {post.title}
                  </h2>
                  <p className="text-sm text-charcoal/50 font-light leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="mt-6 pt-4 border-t border-sage/10">
                    <span className="text-xs font-medium tracking-wider uppercase text-sage group-hover:tracking-[0.15em] transition-all">
                      اقرأ المزيد ←
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
