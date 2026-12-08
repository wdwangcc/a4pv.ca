import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import Card from "@/components/Card";
import TopicNav from "@/components/TopicNav";

export const metadata: Metadata = {
  title: "Get Involved | Justice for Jacky Liang | Action for Public Voice",
};

export default function GetInvolvedPage() {
  return (
    <>
      <TopicNav active="/jacky-liang/get-involved" />

      <Section eyebrow="Take action" title="How to Help">
        <div className="grid gap-6 sm:grid-cols-2">
          <Card title="Attend the Vigil">
            Join the Candlelight Memorial &amp; Solidarity Vigil on Saturday, December
            12, 3&ndash;5 PM at Richmond Public Library Plaza. Bring an LED candle.{" "}
            <Link href="/jacky-liang/vigil" className="font-medium underline">
              Event details →
            </Link>
          </Card>
          <Card title="Share Verified Information">
            Misinformation spreads quickly after incidents like this. Share the{" "}
            <Link href="/jacky-liang/timeline" className="font-medium underline">
              sourced timeline
            </Link>{" "}
            on this site rather than unverified posts, and always check claims against
            primary news reporting.
          </Card>
          <Card title="Support the Family">
            News reports describe a community fundraiser for Jacky Liang&apos;s family
            that has collected significant donations. We have not independently
            verified a specific fundraiser link, so before donating anywhere online,
            confirm you are using an official, verified campaign &mdash; ask event
            organizers in person or via the vigil&apos;s event group for the current,
            verified link, and be cautious of unofficial pages claiming to collect
            funds on the family&apos;s behalf.
          </Card>
          <Card title="Contact Officials">
            Several elected officials have publicly commented on this case. If you
            want to see the investigation and prosecution proceed transparently and
            fairly, consider writing to your local and state/provincial representatives
            expressing that view.{" "}
            <Link href="/contact" className="font-medium underline">
              Contact us
            </Link>{" "}
            if you&apos;d like help finding the right contacts.
          </Card>
        </div>
      </Section>

      <Section eyebrow="A note on care" title="Community Safety & Well-Being">
        <p className="max-w-2xl text-foreground/70">
          This case has understandably caused fear and grief in Chinese-Canadian and
          broader immigrant communities. If you or someone you know is struggling,
          please reach out to local community support services, or contact us &mdash;
          Action for Public Voice is here to help connect people with resources.
        </p>
      </Section>
    </>
  );
}
