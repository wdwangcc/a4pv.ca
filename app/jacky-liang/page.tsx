import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/Section";
import Card from "@/components/Card";
import TopicNav from "@/components/TopicNav";

export const metadata: Metadata = {
  title: "Justice for Jacky Liang | Action for Public Voice",
  description:
    "Action for Public Voice's community hub on the killing of Jacky Jie Cai Liang: background, timeline, vigil event, and ways to get involved.",
};

export default function JackyLiangTopicPage() {
  return (
    <>
      <TopicNav active="/jacky-liang" />

      <section className="mx-auto max-w-5xl px-6 pt-12 pb-6 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground/50">
          Special Topic &middot; 专题
        </p>
        <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
          为梁杰财伸张正义，拒绝暴力
        </h1>
        <h2 className="mb-4 text-xl font-semibold text-foreground/80 sm:text-2xl">
          Justice for Jacky Liang &middot; Say No to Violence
        </h2>
        <p className="mx-auto max-w-2xl text-foreground/70">
          A community hub tracking the case, organizing our local response, and
          pointing to verified ways to help &mdash; maintained by Action for Public
          Voice.
        </p>
      </section>

      <Section eyebrow="Background" title="What Happened">
        <div className="max-w-2xl space-y-4 text-foreground/70">
          <p>
            Jacky Jie Cai Liang (梁杰财), 42, a chef from Enping, Guangdong who had
            moved to New York City to support his family, was attacked on a Brooklyn
            subway train and at the Fort Hamilton Parkway station on the evening of
            November 25, 2026, after a hat was reportedly knocked off his head. He
            underwent emergency brain surgery and was on life support before dying of
            his injuries at Maimonides Medical Center on December 4. The Medical
            Examiner ruled his death a homicide from blunt force head trauma.
          </p>
          <p>
            Three minors were taken into custody. Brooklyn District Attorney Eric
            Gonzalez has said he intends to try the 17-year-old as an adult; as of
            December 7, that suspect faces second-degree murder, first-degree
            manslaughter, second-degree attempted murder, and first-degree assault
            charges, with an arraignment and retention hearing set for December 14.
            The two younger suspects&apos; cases are being handled in family court.
            Prosecutors have said there is no evidence so far that the attack was
            bias-motivated, while not ruling that out; several elected officials have
            publicly called for it to be investigated as a possible hate crime.
          </p>
          <p>
            The case has drawn a large response across North America, including a
            march of thousands across the Brooklyn Bridge, vigils in multiple cities,
            and a community fundraiser for the family. See the{" "}
            <Link href="/jacky-liang/timeline" className="font-medium underline">
              full timeline
            </Link>{" "}
            for a detailed, sourced account.
          </p>
        </div>
      </Section>

      <Section eyebrow="Explore" title="On This Page">
        <div className="grid gap-6 sm:grid-cols-3">
          <Card title="Timeline & News">
            A sourced, chronological record of the case, from the attack through the
            latest court proceedings.{" "}
            <Link href="/jacky-liang/timeline" className="font-medium underline">
              View timeline →
            </Link>
          </Card>
          <Card title="Richmond Vigil, Dec 12">
            Join our local candlelight memorial and solidarity vigil in Richmond, BC.{" "}
            <Link href="/jacky-liang/vigil" className="font-medium underline">
              Event details →
            </Link>
          </Card>
          <Card title="How to Help">
            Ways to support the family, attend the vigil, and contact officials.{" "}
            <Link href="/jacky-liang/get-involved" className="font-medium underline">
              Get involved →
            </Link>
          </Card>
        </div>
      </Section>

      <Section className="pt-0">
        <p className="max-w-2xl text-sm text-foreground/50">
          This page summarizes public news coverage, including Gothamist, NBC News, AP,
          CBS News, Newsweek, and the{" "}
          <a
            href="https://en.wikipedia.org/wiki/Killing_of_Jacky_Jie_Cai_Liang"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Wikipedia article on the case
          </a>
          . Facts are still developing and some details are disputed between sources
          &mdash; please verify with primary reporting before resharing. In line with
          most news coverage, we do not name the minors involved as suspects.
        </p>
      </Section>
    </>
  );
}
