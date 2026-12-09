import Link from "next/link";
import Section from "@/components/Section";
import Card from "@/components/Card";

export default function Home() {
  return (
    <>
      <Link
        href="/jacky-liang"
        className="block bg-foreground px-6 py-3 text-center text-sm font-medium text-background transition hover:opacity-90"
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
            href="/donate"
            className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition hover:opacity-90"
          >
            Donate Now
          </Link>
          <Link
            href="/about"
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
          <Link href="/contact" className="font-medium underline">
            Get in touch
          </Link>{" "}
          to find out how to get started.
        </p>
      </Section>
    </>
  );
}
