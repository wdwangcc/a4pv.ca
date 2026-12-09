import type { Metadata } from "next";
import Section from "@/components/Section";
import Card from "@/components/Card";

export const metadata: Metadata = {
  title: "Programs | Action for Public Voice",
};

export default function ProgramsPage() {
  return (
    <Section eyebrow="What we do" title="Our Main Work">
      <p className="mb-8 max-w-2xl text-foreground/70">
        Mutual aid builds trust; trust builds public opinion; public opinion builds
        power &mdash; 有互助才有信任，有信任才有民意，有民意才有力量.
      </p>
      <div className="grid gap-6 sm:grid-cols-2">
        <Card title="1. 爱心互助 Mutual Aid">
          Helping member residents with real difficulties, within our means; and
          organizing support when members face injustice.
        </Card>
        <Card title="2. 社区之声 Community Voice">
          Collecting residents&apos; concerns and bringing important issues to
          government.
        </Card>
        <Card title="3. 市政之窗 Civic Watch">
          Tracking issues until government responds; tracking elected officials&apos;
          and candidates&apos; records and promises as a reference for elections.
        </Card>
        <Card title="4. 社区活动 Community Activities">
          Public-benefit activities, community service, neighborhood gatherings,
          cultural exchange, and public forums (百家讲坛).
        </Card>
        <Card title="5. 人才培养与接力 Talent & Succession">
          Discovering talent through mutual aid, developing it through action, and
          putting it forward in elections &mdash; helping members understand local
          political institutions and public affairs.
        </Card>
      </div>
    </Section>
  );
}
