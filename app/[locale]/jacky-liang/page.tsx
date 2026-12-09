import type { Metadata } from "next";
import Link from "next/link";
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
        ? "为梁杰财伸张正义 | 民声行动会"
        : "Justice for Jacky Liang | Action for Public Voice",
    description:
      locale === "zh"
        ? "民声行动会关于梁杰财遇害事件的社区专题：背景、时间线、悼念活动与参与方式。"
        : "Action for Public Voice's community hub on the killing of Jacky Jie Cai Liang: background, timeline, vigil event, and ways to get involved.",
  };
}

export default async function JackyLiangTopicPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const base = `/${locale}/jacky-liang`;

  if (locale === "zh") {
    return (
      <>
        <TopicNav locale={locale} active={base} />

        <section className="mx-auto max-w-5xl px-6 pt-12 pb-6 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-foreground/50">
            专题
          </p>
          <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
            为梁杰财伸张正义，拒绝暴力
          </h1>
          <p className="mx-auto max-w-2xl text-foreground/70">
            一个由民声行动会维护的社区专题页面，跟踪事件进展、组织本地响应，并提供经核实的参与方式。
          </p>
        </section>

        <Section eyebrow="背景" title="事件经过">
          <div className="max-w-2xl space-y-4 text-foreground/70">
            <p>
              梁杰财，42岁，广东恩平人，厨师，移居纽约以供养家人。2026年11月25日晚，他在布鲁克林地铁车厢及
              Fort Hamilton Parkway 站遭到袭击，据报起因是他的帽子被打落。他接受了紧急脑部手术并一度依靠生命支持系统，于12月4日在
              Maimonides 医疗中心因伤重不治。法医将死因定性为他杀，系头部钝器外伤所致。
            </p>
            <p>
              三名未成年人因此案被拘。布鲁克林地区检察官 Eric Gonzalez
              表示将以成人身份起诉其中一名17岁嫌犯；截至12月7日，该嫌犯面临二级谋杀、一级过失杀人、二级谋杀未遂及一级人身伤害等指控，预定12月14日出庭。另两名较年幼的嫌犯案件由少年法庭处理。检方表示目前没有证据显示此案出于偏见动机，但不排除这一可能；多名民选官员已公开呼吁将此案作为仇恨犯罪调查。
            </p>
            <p>
              此案在北美引发强烈反响，包括数千人跨越布鲁克林大桥的游行、多个城市的悼念活动，以及为其家人发起的社区筹款。详见
              {" "}
              <Link href={`${base}/timeline`} className="font-medium text-primary underline">
                完整时间线
              </Link>
              。
            </p>
          </div>
        </Section>

        <Section eyebrow="浏览本专题" title="本页内容">
          <div className="grid gap-6 sm:grid-cols-3">
            <Card title="时间线与新闻">
              有据可查的事件记录，从袭击发生到最新的法庭程序。{" "}
              <Link href={`${base}/timeline`} className="font-medium text-primary underline">
                查看时间线 →
              </Link>
            </Card>
            <Card title="12月12日列治文悼念活动">
              参加我们在列治文举行的本地烛光悼念与声援活动。{" "}
              <Link href={`${base}/vigil`} className="font-medium text-primary underline">
                查看活动详情 →
              </Link>
            </Card>
            <Card title="如何参与">
              支持家属、参加活动、联系官员的多种方式。{" "}
              <Link href={`${base}/get-involved`} className="font-medium text-primary underline">
                参与方式 →
              </Link>
            </Card>
          </div>
        </Section>

        <Section className="pt-0">
          <p className="max-w-2xl text-sm text-foreground/50">
            本页内容综合自公开新闻报道，包括 Gothamist、NBC News、美联社（AP）及{" "}
            <a
              href="https://en.wikipedia.org/wiki/Killing_of_Jacky_Jie_Cai_Liang"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              维基百科相关词条
            </a>
            。案情仍在发展，部分细节在不同报道间存在差异，转发前请核实原始报道。与大多数新闻报道一致，我们不公开涉案未成年人的姓名。
          </p>
        </Section>
      </>
    );
  }

  return (
    <>
      <TopicNav locale={locale} active={base} />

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
            <Link href={`${base}/timeline`} className="font-medium text-primary underline">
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
            <Link href={`${base}/timeline`} className="font-medium text-primary underline">
              View timeline →
            </Link>
          </Card>
          <Card title="Richmond Vigil, Dec 12">
            Join our local candlelight memorial and solidarity vigil in Richmond, BC.{" "}
            <Link href={`${base}/vigil`} className="font-medium text-primary underline">
              Event details →
            </Link>
          </Card>
          <Card title="How to Help">
            Ways to support the family, attend the vigil, and contact officials.{" "}
            <Link href={`${base}/get-involved`} className="font-medium text-primary underline">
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
