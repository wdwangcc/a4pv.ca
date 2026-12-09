import type { Metadata } from "next";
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
    title: locale === "zh" ? "联系我们 | 民声行动会" : "Contact | Action for Public Voice",
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  if (locale === "zh") {
    return (
      <Section eyebrow="联系方式" title="联系我们">
        <div className="grid gap-10 sm:grid-cols-2">
          <div>
            <h3 className="mb-2 text-lg font-semibold">联系我们</h3>
            <p className="mb-4 text-foreground/70">
              有疑问、想做义工，或希望与我们合作？欢迎留言给我们。
            </p>
            <p className="text-foreground/70">
              邮箱：{" "}
              <a href="mailto:info@a4pv.ca" className="font-medium text-primary underline">
                info@a4pv.ca
              </a>
            </p>
          </div>

          <form className="flex flex-col gap-4">
            <input
              type="text"
              name="name"
              placeholder="您的姓名"
              className="rounded-lg border border-black/10 px-4 py-2 text-sm"
            />
            <input
              type="email"
              name="email"
              placeholder="您的邮箱"
              className="rounded-lg border border-black/10 px-4 py-2 text-sm"
            />
            <textarea
              name="message"
              placeholder="您的留言"
              rows={4}
              className="rounded-lg border border-black/10 px-4 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition hover:bg-primary-dark"
            >
              发送留言
            </button>
            <p className="text-xs text-foreground/50">
              此表单目前仅为占位展示，尚未连接后台 &mdash; 如需联系请直接发邮件。
            </p>
          </form>
        </div>
      </Section>
    );
  }

  return (
    <Section eyebrow="Get in touch" title="Contact Us">
      <div className="grid gap-10 sm:grid-cols-2">
        <div>
          <h3 className="mb-2 text-lg font-semibold">Reach out</h3>
          <p className="mb-4 text-foreground/70">
            Have a question, want to volunteer, or interested in partnering with us?
            Send us a message.
          </p>
          <p className="text-foreground/70">
            Email:{" "}
            <a href="mailto:info@a4pv.ca" className="font-medium text-primary underline">
              info@a4pv.ca
            </a>
          </p>
        </div>

        <form className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Your name"
            className="rounded-lg border border-black/10 px-4 py-2 text-sm"
          />
          <input
            type="email"
            name="email"
            placeholder="Your email"
            className="rounded-lg border border-black/10 px-4 py-2 text-sm"
          />
          <textarea
            name="message"
            placeholder="Your message"
            rows={4}
            className="rounded-lg border border-black/10 px-4 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition hover:bg-primary-dark"
          >
            Send Message
          </button>
          <p className="text-xs text-foreground/50">
            This form is a placeholder &mdash; it is not yet wired to a backend. Please
            email us directly for now.
          </p>
        </form>
      </div>
    </Section>
  );
}
