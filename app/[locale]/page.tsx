import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import Card from "@/components/Card";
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
    title:
      locale === "zh"
        ? "民声行动会 Action for Public Voice"
        : "Action for Public Voice",
    description:
      locale === "zh"
        ? "民声行动会（APV）是一个独立、非营利的社区公民组织，致力于服务我们的社区。"
        : "Action for Public Voice (APV) is a non-profit organization dedicated to serving our community.",
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  if (locale === "zh") {
    return (
      <>
        <Link
          href={`/${locale}/jacky-liang`}
          className="block bg-primary px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-primary-dark"
        >
          近期活动：为梁杰财举行的烛光悼念与声援活动 &middot;
          12月12日（周六）下午3&ndash;5点，列治文图书馆广场 &middot; 了解详情 →
        </Link>

        <section className="mx-auto max-w-5xl px-6 py-24 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-foreground/50">
            民声行动会 &middot; 非营利社区公民组织
          </p>
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl">
            汇聚民声，付诸行动
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-foreground/70">
            民声行动会汇聚民声，赢得信任，与居民齐心协力，共建一个有温度、有力量、有责任感的社区。
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href={`/${locale}/donate`}
              className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition hover:bg-primary-dark"
            >
              立即捐助
            </Link>
            <Link
              href={`/${locale}/about`}
              className="rounded-full border border-black/10 px-6 py-3 text-sm font-medium transition hover:bg-black/5"
            >
              了解更多
            </Link>
          </div>
        </section>

        <Section eyebrow="我们的工作" title="主要工作">
          <div className="grid gap-6 sm:grid-cols-3">
            <Card title="爱心互助">
              在力所能及的情况下，协助居民会员解决实际困难；居民遭遇不公时，组织力量予以协助。
            </Card>
            <Card title="社区之声">收集居民诉求，把重要议题提交政府。</Card>
            <Card title="市政之窗">
              持续跟踪议题直至政府答复；对民选官员和参选人进行足迹跟踪。
            </Card>
          </div>
        </Section>

        <Section eyebrow="参与我们" title="加入我们">
          <p className="max-w-2xl text-foreground/70">
            认同协会理念，即可免费加入会员。无论是担任义工、捐助，还是帮忙传播理念，都能帮助我们把民声化为行动。
            {" "}
            <Link href={`/${locale}/contact`} className="font-medium text-primary underline">
              联系我们
            </Link>
            ，了解如何参与。
          </p>
        </Section>
      </>
    );
  }

  return (
    <>
      <Link
        href={`/${locale}/jacky-liang`}
        className="block bg-primary px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-primary-dark"
      >
        Upcoming: Candlelight Memorial &amp; Solidarity Vigil for Jacky Liang &middot;
        Sat Dec 12, 3&ndash;5 PM, Richmond Public Library Plaza &middot; Learn more →
      </Link>

      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-foreground/50">
          民声行动会 &middot; A non-profit civic organization
        </p>
        <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl">
          Turning Voices into Action
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-foreground/70">
          Action for Public Voice gathers public voice, earns trust, and works
          together with residents to build a community with warmth, strength, and
          responsibility &mdash; 汇聚民声，赢得信任，齐心协力，共建社区。
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href={`/${locale}/donate`}
            className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-white transition hover:bg-primary-dark"
          >
            Donate Now
          </Link>
          <Link
            href={`/${locale}/about`}
            className="rounded-full border border-black/10 px-6 py-3 text-sm font-medium transition hover:bg-black/5"
          >
            Learn More
          </Link>
        </div>
      </section>

      <Section eyebrow="What we do" title="Our Main Work">
        <div className="grid gap-6 sm:grid-cols-3">
          <Card title="爱心互助 Mutual Aid">
            Helping members with real difficulties, and organizing support when
            members face injustice.
          </Card>
          <Card title="社区之声 Community Voice">
            Collecting residents&apos; concerns and bringing important issues to
            government.
          </Card>
          <Card title="市政之窗 Civic Watch">
            Tracking issues until government responds, and tracking elected
            officials&apos; and candidates&apos; records.
          </Card>
        </div>
      </Section>

      <Section eyebrow="Get involved" title="Join Us">
        <p className="max-w-2xl text-foreground/70">
          Membership is free for anyone who agrees with our charter. Whether you
          volunteer your time, donate, or spread the word, you can help us turn
          voices into action.{" "}
          <Link href={`/${locale}/contact`} className="font-medium text-primary underline">
            Get in touch
          </Link>{" "}
          to find out how to get started.
        </p>
      </Section>
    </>
  );
}
