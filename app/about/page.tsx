import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import Card from "@/components/Card";

export const metadata: Metadata = {
  title: "About | Action for Public Voice",
};

export default function AboutPage() {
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
          <Link href="/about/constitution" className="font-medium underline">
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
