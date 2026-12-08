import type { Metadata } from "next";
import Image from "next/image";
import Section from "@/components/Section";
import Card from "@/components/Card";
import TopicNav from "@/components/TopicNav";

export const metadata: Metadata = {
  title: "Candlelight Memorial & Solidarity Vigil | Justice for Jacky Liang | Action for Public Voice",
  description:
    "Candlelight Memorial & Solidarity Vigil for Jacky Jie Cai Liang, Saturday Dec 12, 3–5 PM, Richmond Public Library Plaza.",
};

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=7700+Minoru+Gate,+Richmond,+BC+V6Y+1R8";

export default function JackyLiangVigilPage() {
  return (
    <>
      <TopicNav active="/jacky-liang/vigil" />

      <section className="mx-auto max-w-5xl px-6 pt-12 pb-6 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground/50">
          Community Event &middot; 社区活动
        </p>
        <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
          为梁杰财伸张正义，拒绝暴力
        </h1>
        <h2 className="mb-4 text-xl font-semibold text-foreground/80 sm:text-2xl">
          Justice for Jacky Liang &middot; Say No to Violence
        </h2>
        <p className="mx-auto max-w-2xl text-foreground/70">
          悼念不幸逝去的同胞 &mdash; Candlelight Memorial &amp; Solidarity Vigil
        </p>
      </section>

      <div className="mx-auto mb-10 max-w-md px-6">
        <Image
          src="/vigil-jacky-liang-poster.jpg"
          alt="Event poster: Justice for Jacky Liang, Say No to Violence — Candlelight Memorial & Solidarity Vigil"
          width={1012}
          height={1555}
          className="w-full rounded-2xl border border-black/10"
          priority
        />
      </div>

      <Section eyebrow="Event details &middot; 活动详情" title="When & Where">
        <div className="grid gap-6 sm:grid-cols-2">
          <Card title="时间 / Date & Time">
            Saturday, December 12, 2026
            <br />
            3:00 PM &ndash; 5:00 PM (tentative, subject to change)
          </Card>
          <Card title="地点 / Location">
            Richmond Public Library Plaza
            <br />
            7700 Minoru Gate, Richmond, BC V6Y 1R8
            <br />
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline"
            >
              Get directions
            </a>
          </Card>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <Card title="活动形式 / Program">
            Candlelight vigil &middot; speeches &middot; community solidarity.
            <br />
            烛光悼念 &middot; 致辞发言 &middot; 社区声援
          </Card>
          <Card title="参与方式 / How to Join">
            This is a peaceful, stationary gathering &mdash; no march. Please bring an
            LED electronic candle. Scan the QR code on the event poster above to join
            the event discussion group for live updates.
          </Card>
        </div>
      </Section>

      <Section eyebrow="Background &middot; 事件背景" title="What Happened">
        <div className="max-w-2xl space-y-4 text-foreground/70">
          <p>
            Jacky Jie Cai Liang (梁杰财), 42, a chef from Enping, Guangdong who had
            moved to New York City to support his family, was attacked on a Brooklyn
            subway train and at the Fort Hamilton Parkway station on the evening of
            November 25, 2026. He died from his injuries at Maimonides Medical Center
            on December 4, and the Medical Examiner ruled his death a homicide.
          </p>
          <p>
            Three teenagers were taken into custody in connection with the attack. The
            Brooklyn District Attorney&apos;s office has said it intends to try the
            17-year-old as an adult on murder and manslaughter charges, with a court
            date set for December 14; the two younger suspects were referred to family
            court. Prosecutors have said there is no evidence so far that the attack
            was bias-motivated, while not ruling it out.
          </p>
          <p>
            The killing has drawn a large community response, including a march of
            thousands across the Brooklyn Bridge, vigils in several North American
            cities, and a community fundraiser for his family that has raised
            significant support. This Richmond vigil is part of that broader wave of
            community mourning and calls for public safety and justice. See the{" "}
            <a href="/jacky-liang/timeline" className="underline">
              full timeline
            </a>{" "}
            for more detail.
          </p>
          <p className="text-sm text-foreground/50">
            Background summarized from public news coverage, including Gothamist, NBC
            News, AP, and the{" "}
            <a
              href="https://en.wikipedia.org/wiki/Killing_of_Jacky_Jie_Cai_Liang"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Wikipedia article on the case
            </a>
            . Facts are still developing &mdash; please verify details with primary
            news sources before sharing.
          </p>
        </div>
      </Section>

      <Section eyebrow="Organized by" title="Hosted & Supported By">
        <p className="max-w-2xl text-foreground/70">
          Action for Public Voice (民声行动会), together with community media and
          organization partners including Cool News (酷天新闻), Lahoo.ca (乐活网), and
          SG Media (雪雁传媒), among other community groups.
        </p>
      </Section>
    </>
  );
}
