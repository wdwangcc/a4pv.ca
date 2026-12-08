import type { Metadata } from "next";
import Section from "@/components/Section";

export const metadata: Metadata = {
  title: "News | Action for Public Voice",
};

const POSTS = [
  {
    title: "Welcome to our new website",
    date: "2026-01-01",
    excerpt: "We're excited to launch our new site to better share our work with you.",
  },
  {
    title: "Volunteer appreciation event recap",
    date: "2025-11-15",
    excerpt: "Thank you to everyone who joined us to celebrate our volunteers this year.",
  },
];

export default function NewsPage() {
  return (
    <Section eyebrow="Updates" title="News">
      <div className="flex flex-col gap-8">
        {POSTS.map((post) => (
          <article key={post.title} className="border-b border-black/10 pb-8">
            <p className="mb-1 text-sm text-foreground/50">{post.date}</p>
            <h3 className="mb-2 text-xl font-semibold">{post.title}</h3>
            <p className="text-foreground/70">{post.excerpt}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
