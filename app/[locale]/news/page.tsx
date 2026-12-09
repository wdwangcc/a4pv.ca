import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import { locales, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: locale === "zh" ? "新闻动态 | 民声行动会" : "News | Action for Public Voice",
  };
}

const POSTS = {
  en: [
    {
      title: "Justice for Jacky Liang: timeline, vigil, and how to help",
      date: "2026-12-08",
      excerpt:
        "Our community hub on the killing of Jacky Jie Cai Liang — background, a sourced timeline, our Dec 12 Richmond vigil, and verified ways to get involved.",
      href: "jacky-liang",
    },
  ],
  zh: [
    {
      title: "为梁杰财伸张正义：事件时间线、悼念活动与参与方式",
      date: "2026-12-08",
      excerpt:
        "我们关于梁杰财遇害事件的专题页面 — 背景介绍、有据可查的时间线、12月12日列治文悼念活动，以及经核实的参与方式。",
      href: "jacky-liang",
    },
  ],
} as const;

export default async function NewsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const posts = POSTS[locale];

  return (
    <Section eyebrow={locale === "zh" ? "动态" : "Updates"} title={locale === "zh" ? "新闻动态" : "News"}>
      <div className="flex flex-col gap-8">
        {posts.map((post) => (
          <article key={post.title} className="border-b border-black/10 pb-8">
            <p className="mb-1 text-sm text-foreground/50">{post.date}</p>
            <h3 className="mb-2 text-xl font-semibold">
              {"href" in post && post.href ? (
                <Link href={`/${locale}/${post.href}`} className="hover:underline">
                  {post.title}
                </Link>
              ) : (
                post.title
              )}
            </h3>
            <p className="text-foreground/70">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
