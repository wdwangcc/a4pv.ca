import type { Metadata } from "next";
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
          Action for Public Voice (APV) was founded to address unmet needs in our community through direct
          service, education, and advocacy. We believe lasting change happens when
          neighbors, volunteers, and local organizations work together.
        </p>
      </Section>

      <Section eyebrow="Our mission" title="Mission & Values">
        <div className="grid gap-6 sm:grid-cols-2">
          <Card title="Our Mission">
            To empower individuals and families by providing accessible resources,
            education, and advocacy that build long-term resilience.
          </Card>
          <Card title="Our Values">
            Compassion, integrity, and accountability guide every program we run and
            every partnership we build.
          </Card>
        </div>
      </Section>

      <Section eyebrow="Our people" title="Team">
        <p className="max-w-2xl text-foreground/70">
          Our small staff is supported by a dedicated board of directors and a growing
          community of volunteers. Team bios coming soon.
        </p>
      </Section>
    </>
  );
}
