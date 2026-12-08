import type { Metadata } from "next";
import Section from "@/components/Section";
import Card from "@/components/Card";

export const metadata: Metadata = {
  title: "Donate | Action for Public Voice",
};

export default function DonatePage() {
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
