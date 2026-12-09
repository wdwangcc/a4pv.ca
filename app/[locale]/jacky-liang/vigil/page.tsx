import type { Metadata } from "next";
import Image from "next/image";
import Section from "@/components/Section";
import Card from "@/components/Card";
import TopicNav from "@/components/TopicNav";
import { locales, type Locale } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title:
      locale === "zh"
        ? "烛光悼念活动 | 为梁杰财伸张正义 | 民声行动会"
        : "Candlelight Memorial & Solidarity Vigil | Justice for Jacky Liang | Action for Public Voice",
    description:
      locale === "zh"
        ? "为梁杰财举行的烛光悼念与声援活动，12月12日（周六）下午3-5点，列治文图书馆广场。"
        : "Candlelight Memorial & Solidarity Vigil for Jacky Jie Cai Liang, Saturday Dec 12, 3–5 PM, Richmond Public Library Plaza.",
  };
}

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=7700+Minoru+Gate,+Richmond,+BC+V6Y+1R8";

export default async function JackyLiangVigilPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const base = `/${locale}/jacky-liang`;

  if (locale === "zh") {
    return (
      <>
        <TopicNav locale={locale} active={`${base}/vigil`} />

        <section className="mx-auto max-w-5xl px-6 pt-12 pb-6 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground/50">
            社区活动
          </p>
          <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
            为梁杰财伸张正义，拒绝暴力
          </h1>
          <p className="mx-auto max-w-2xl text-foreground/70">
            悼念不幸逝去的同胞 &mdash; 烛光悼念与声援活动
          </p>
        </section>

        <div className="mx-auto mb-10 max-w-md px-6">
          <Image
            src="/vigil-jacky-liang-poster.jpg"
            alt="活动海报：为梁杰财伸张正义，拒绝暴力 — 烛光悼念与声援活动"
            width={1012}
            height={1555}
            className="w-full rounded-2xl border border-black/10"
            priority
          />
        </div>

        <Section eyebrow="活动详情" title="时间与地点">
          <div className="grid gap-6 sm:grid-cols-2">
            <Card title="时间">
              2026年12月12日（周六）
              <br />
              下午3:00 &ndash; 5:00（暂定，如有变动以通知为准）
            </Card>
            <Card title="地点">
              列治文图书馆广场
              <br />
              7700 Minoru Gate, Richmond, BC V6Y 1R8
              <br />
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline"
              >
                获取路线
              </a>
            </Card>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <Card title="活动形式">烛光悼念 &middot; 致辞发言 &middot; 社区声援</Card>
            <Card title="参与方式">
              本次为和平、定点集会，不游行。请携带LED电子蜡烛。扫描上方海报上的二维码加入活动交流群，获取最新消息。
            </Card>
          </div>
        </Section>

        <Section eyebrow="事件背景" title="事件经过">
          <div className="max-w-2xl space-y-4 text-foreground/70">
            <p>
              梁杰财，42岁，广东恩平人，厨师，移居纽约以供养家人。2026年11月25日晚，他在布鲁克林地铁车厢及
              Fort Hamilton Parkway 站遭到袭击。他于12月4日在 Maimonides
              医疗中心因伤重不治，法医将死因定性为他杀。
            </p>
            <p>
              三名未成年人因此案被拘。布鲁克林地区检察官办公室表示将以成人身份起诉其中一名17岁嫌犯，面临谋杀与过失杀人等指控，预定12月14日出庭；另两名较年幼的嫌犯案件由少年法庭处理。检方表示目前没有证据显示此案出于偏见动机，但不排除这一可能。
            </p>
            <p>
              此案引发了强烈的社区反响，包括数千人跨越布鲁克林大桥的游行、北美多个城市的悼念活动，以及为其家人发起的社区筹款。列治文的这场活动是这波社区悼念与呼吁正义浪潮的一部分。详见{" "}
              <a href={`${base}/timeline`} className="underline">
                完整时间线
              </a>
              。
            </p>
            <p className="text-sm text-foreground/50">
              背景内容综合自公开新闻报道，包括 Gothamist、NBC News、美联社（AP）及{" "}
              <a
                href="https://en.wikipedia.org/wiki/Killing_of_Jacky_Jie_Cai_Liang"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                维基百科相关词条
              </a>
              。案情仍在发展，转发前请核实原始报道。
            </p>
          </div>
        </Section>

        <Section eyebrow="主办方" title="主办与支持单位">
          <p className="max-w-2xl text-foreground/70">
            民声行动会，联合社区媒体及合作团体共同主办，包括酷天新闻、乐活网（Lahoo.ca）及雪雁传媒，以及其他社区团体。
          </p>
        </Section>
      </>
    );
  }

  return (
    <>
      <TopicNav locale={locale} active={`${base}/vigil`} />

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
              className="font-medium text-primary underline"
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
            <a href={`${base}/timeline`} className="underline">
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
