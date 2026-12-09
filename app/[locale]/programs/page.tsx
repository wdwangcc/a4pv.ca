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
    title: locale === "zh" ? "工作内容 | 民声行动会" : "Programs | Action for Public Voice",
  };
}

export default async function ProgramsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  if (locale === "zh") {
    return (
      <Section eyebrow="我们的工作" title="主要工作">
        <p className="mb-8 max-w-2xl text-foreground/70">
          有互助才有信任，有信任才有民意，有民意才有力量。
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          <Card title="1. 爱心互助">
            在自愿和力所能及的情况下，协助居民会员解决实际困难；居民遭遇不公时，组织力量予以协助。近期实例：
            {" "}
            <Link href={`/${locale}/jacky-liang`} className="font-medium text-primary underline">
              为梁杰财伸张正义专题
            </Link>
            。
          </Card>
          <Card title="2. 社区之声">收集居民诉求，把重要议题提交政府。</Card>
          <Card title="3. 市政之窗">
            持续跟踪议题，直至政府答复；对民选官员和参选人进行足迹跟踪，记录其履职表现与承诺，供选举参考。
          </Card>
          <Card title="4. 社区活动">公益活动、社区服务、邻里联谊、文化交流和百家讲坛。</Card>
          <Card title="5. 人才培养与接力">
            在互助中发现人才，在行动中培养人才，在选举中推举人才；帮助会员了解本地政治制度与公共事务。
          </Card>
        </div>
      </Section>
    );
  }

  return (
    <Section eyebrow="What we do" title="Our Main Work">
      <p className="mb-8 max-w-2xl text-foreground/70">
        Mutual aid builds trust; trust builds public opinion; public opinion builds
        power.
      </p>
      <div className="grid gap-6 sm:grid-cols-2">
        <Card title="1. Mutual Aid">
          Helping member residents with real difficulties, within our means; and
          organizing support when members face injustice. Current example:{" "}
          <Link href={`/${locale}/jacky-liang`} className="font-medium text-primary underline">
            Justice for Jacky Liang
          </Link>
          .
        </Card>
        <Card title="2. Community Voice">
          Collecting residents&apos; concerns and bringing important issues to
          government.
        </Card>
        <Card title="3. Civic Watch">
          Tracking issues until government responds; tracking elected officials&apos;
          and candidates&apos; records and promises as a reference for elections.
        </Card>
        <Card title="4. Community Activities">
          Public-benefit activities, community service, neighborhood gatherings,
          cultural exchange, and public forums.
        </Card>
        <Card title="5. Talent & Succession">
          Discovering talent through mutual aid, developing it through action, and
          putting it forward in elections &mdash; helping members understand local
          political institutions and public affairs.
        </Card>
      </div>
    </Section>
  );
}
