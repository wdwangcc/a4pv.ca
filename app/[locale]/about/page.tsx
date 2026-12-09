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
    title: locale === "zh" ? "关于我们 | 民声行动会" : "About | Action for Public Voice",
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;

  if (locale === "zh") {
    return (
      <>
        <Section eyebrow="关于我们" title="关于民声行动会">
          <p className="max-w-2xl text-foreground/70">
            民声行动会 Action for Public Voice Association（APV）是一个独立、非营利的社区公民组织。我们的宗旨是
            <span className="italic">汇聚民声，赢得信任，齐心协力，共建社区</span>。我们的愿景是建设有温度、有力量、有责任感的社区。口号：汇聚民声，付诸行动。
          </p>
        </Section>

        <Section eyebrow="立场" title="独立自主，立足加拿大">
          <p className="max-w-2xl text-foreground/70">
            本会不隶属或依附于任何政党、政府或团体，不受任何外国政府或组织影响，但不排除和理念相近的加拿大其他组织合作。我们立足加拿大，尊重法治、民主和多元文化，遵循本地法律法规，关切加拿大社区利益。我们以理念和实绩为准，不做任何政党的铁票仓：市级选举重在看人；省级和联邦选举兼顾政党理念与候选人表现。
          </p>
        </Section>

        <Section eyebrow="核心价值" title="指引我们的价值观">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Card title="行动">行大于言，认同纲领，即付诸行动。</Card>
            <Card title="包容">求同存异，尊重差异，不因分歧伤和气。</Card>
            <Card title="正义">面对不公，挺身而出，维护公平正义。</Card>
            <Card title="责任">勇于担当，主动付出，对社区与会员负责。</Card>
          </div>
        </Section>

        <Section eyebrow="本会纲领" title="以纲领治会">
          <p className="max-w-2xl text-foreground/70">
            本会以纲领为治理依据 &mdash; 通过于2026年12月2日 &mdash; 明确了我们的宗旨、价值观、主要工作，以及我们如何实行不依赖任何个人的集体治理。{" "}
            <Link href={`/${locale}/about/constitution`} className="font-medium text-primary underline">
              阅读纲领摘要 →
            </Link>
          </p>
        </Section>

        <Section eyebrow="我们的团队" title="团队">
          <p className="max-w-2xl text-foreground/70">
            本会由会员大会选举产生的理事会领导，日常决策由常务理事会（由理事长主持）负责，领导层职务设有任期并负责培养接班人。团队介绍即将发布。
          </p>
        </Section>
      </>
    );
  }

  return (
    <>
      <Section eyebrow="Who we are" title="About Action for Public Voice">
        <p className="max-w-2xl text-foreground/70">
          民声行动会 Action for Public Voice Association (APV) is an independent,
          non-profit community civic organization. Our purpose (宗旨) is to gather
          public voice, earn trust, and work together to build community &mdash;{" "}
          <span className="italic">汇聚民声，赢得信任，齐心协力，共建社区</span>. Our
          vision (愿景) is a community with warmth, strength, and a sense of
          responsibility. Our motto: Turning Voices into Action &middot; 汇聚民声，付诸行动.
        </p>
      </Section>

      <Section eyebrow="Our position &middot; 立场" title="Independent & Rooted in Canada">
        <p className="max-w-2xl text-foreground/70">
          APV is not affiliated with or controlled by any political party, government,
          or foreign organization, though we may work with like-minded Canadian
          groups. We are rooted in Canada: we respect the rule of law, democracy, and
          multiculturalism, follow local laws and regulations, and focus on the
          interests of our community. We judge issues and candidates on values and
          track record rather than party loyalty &mdash; weighing the person in
          municipal elections, and both platform and performance in provincial and
          federal elections.
        </p>
      </Section>

      <Section eyebrow="Core values &middot; 核心价值" title="What Guides Us">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card title="行动 Action">
            Actions speak louder than words &mdash; once we agree with our charter, we
            act on it.
          </Card>
          <Card title="包容 Inclusion">
            We seek common ground, respect differences, and don&apos;t let
            disagreement break community ties.
          </Card>
          <Card title="正义 Justice">
            We stand up in the face of injustice and work to uphold fairness.
          </Card>
          <Card title="责任 Responsibility">
            We take ownership, act proactively, and hold ourselves accountable to our
            community and members.
          </Card>
        </div>
      </Section>

      <Section eyebrow="Our charter" title="Governed by Our Charter">
        <p className="max-w-2xl text-foreground/70">
          APV is governed by our founding charter (纲领) &mdash; adopted December 2,
          2026 &mdash; which sets out our mission, values, main areas of work, and how
          we govern ourselves collectively, without depending on any one individual.{" "}
          <Link href={`/${locale}/about/constitution`} className="font-medium text-primary underline">
            Read a summary of our charter →
          </Link>
        </p>
      </Section>

      <Section eyebrow="Our people" title="Team">
        <p className="max-w-2xl text-foreground/70">
          Our association is led by a Standing Executive Committee (常务理事会) under
          a Board of Directors (理事会) elected by the general membership, with
          leadership terms and succession planning built into our governance. Team
          bios coming soon.
        </p>
      </Section>
    </>
  );
}
