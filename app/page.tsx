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
          A non-profit organization
        </p>
        <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl">
          Building a stronger, more connected community
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-foreground/70">
          Action for Public Voice partners with local residents, volunteers, and donors to deliver programs
          that create lasting, positive change where it&apos;s needed most.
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

      <Section eyebrow="What we do" title="Our Programs">
        <div className="grid gap-6 sm:grid-cols-3">
          <Card title="Community Support">
            Food, housing, and resource assistance for families facing hardship.
          </Card>
          <Card title="Education & Mentorship">
            Tutoring, scholarships, and mentorship for youth and newcomers.
          </Card>
          <Card title="Health & Wellness">
            Workshops and services that promote physical and mental well-being.
          </Card>
        </div>
      </Section>

      <Section eyebrow="Get involved" title="Join Us">
        <p className="max-w-2xl text-foreground/70">
          Whether you volunteer your time, donate, or spread the word, you can help us
          reach more people who need support.{" "}
          <Link href="/contact" className="font-medium underline">
            Get in touch
          </Link>{" "}
          to find out how to get started.
        </p>
      </Section>
    </>
  );
}
