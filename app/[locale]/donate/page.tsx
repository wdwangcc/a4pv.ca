import type { Metadata } from "next";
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
    title: locale === "zh" ? "捐助我们 | 民声行动会" : "Donate | Action for Public Voice",
  };
}

export default async function DonatePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  if (locale === "zh") {
    return (
      <Section eyebrow="支持我们的工作" title="捐助我们">
        <p className="mb-8 max-w-2xl text-foreground/70">
          您的捐款将直接用于支持我们的社区项目。线上捐款功能即将上线 &mdash; 目前如需捐款，请与我们联系安排。
        </p>
        <div className="grid gap-6 sm:grid-cols-3">
          <Card title="单次捐款">一次性支持任意金额，帮助我们开展工作。</Card>
          <Card title="月捐计划">成为长期支持者，设立每月定期捐款。</Card>
          <Card title="担任义工">也可以捐出您的时间 &mdash; 请访问联系我们页面参与义工工作。</Card>
        </div>
      </Section>
    );
  }

  return (
    <Section eyebrow="Support our work" title="Donate">
      <p className="mb-8 max-w-2xl text-foreground/70">
        Your donation directly funds our community programs. Online giving is coming
        soon — in the meantime, reach out to arrange a donation.
      </p>
      <div className="grid gap-6 sm:grid-cols-3">
        <Card title="One-Time Gift">
          Make a single contribution of any amount to support our programs.
        </Card>
        <Card title="Monthly Giving">
          Become a sustaining donor with a recurring monthly gift.
        </Card>
        <Card title="Volunteer">
          Donate your time instead &mdash; visit our Contact page to get involved.
        </Card>
      </div>
    </Section>
  );
}
