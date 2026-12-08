import type { Metadata } from "next";
import Section from "@/components/Section";
import Card from "@/components/Card";

export const metadata: Metadata = {
  title: "Programs | Action for Public Voice",
};

export default function ProgramsPage() {
  return (
    <Section eyebrow="What we do" title="Our Programs">
      <div className="grid gap-6 sm:grid-cols-2">
        <Card title="Community Support">
          Food hampers, housing referrals, and emergency assistance for families facing
          hardship.
        </Card>
        <Card title="Education & Mentorship">
          Tutoring, scholarships, and one-on-one mentorship for youth and newcomers.
        </Card>
        <Card title="Health & Wellness">
          Free workshops and services supporting physical and mental well-being.
        </Card>
        <Card title="Community Events">
          Seasonal gatherings and workshops that bring neighbors together.
        </Card>
      </div>
    </Section>
  );
}
