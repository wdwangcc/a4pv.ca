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
        ? "参与方式 | 为梁杰财伸张正义 | 民声行动会"
        : "Get Involved | Justice for Jacky Liang | Action for Public Voice",
  };
}

export default async function GetInvolvedPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const base = `/${locale}/jacky-liang`;

  if (locale === "zh") {
    return (
      <>
        <TopicNav locale={locale} active={`${base}/get-involved`} />

        <Section eyebrow="行动起来" title="如何参与">
          <div className="grid gap-6 sm:grid-cols-2">
            <Card title="参加悼念活动">
              参加12月12日（周六）下午3-5点在列治文图书馆广场举行的烛光悼念与声援活动，请携带LED电子蜡烛。{" "}
              <Link href={`${base}/vigil`} className="font-medium text-primary underline">
                查看活动详情 →
              </Link>
            </Card>
            <Card title="传播经核实的信息">
              类似事件发生后谣言容易快速传播。请分享本站{" "}
              <Link href={`${base}/timeline`} className="font-medium text-primary underline">
                有据可查的时间线
              </Link>
              ，而非未经证实的帖子，转发前务必与原始新闻报道核实。
            </Card>
            <Card title="支持家属">
              新闻报道提到有社区筹款活动为梁杰财家属募集了大量捐款。我们尚未独立核实具体的筹款链接，因此在线上捐款前，请务必确认使用的是官方、经核实的筹款渠道
              &mdash; 可当面向活动主办方或通过活动交流群询问最新、经核实的链接，并对声称代表家属募款的非官方页面保持警惕。
            </Card>
            <Card title="联系官员">
              多位民选官员已就此案公开表态。如果您希望看到调查和起诉程序公开、透明、公正地进行，可考虑致信您本地及省/州级代表表达这一诉求。{" "}
              <Link href={`/${locale}/contact`} className="font-medium text-primary underline">
                联系我们
              </Link>
              ，如需帮助寻找合适的联系方式。
            </Card>
          </div>
        </Section>

        <Section eyebrow="关爱提醒" title="社区安全与身心健康">
          <p className="max-w-2xl text-foreground/70">
            此案在华裔及更广泛的移民社区中引发了可以理解的恐惧与悲痛。如果您或您认识的人正在经历困难，请联系当地社区支持服务，或联系我们
            &mdash; 民声行动会随时愿意帮助大家连接相关资源。
          </p>
        </Section>
      </>
    );
  }

  return (
    <>
      <TopicNav locale={locale} active={`${base}/get-involved`} />

      <Section eyebrow="Take action" title="How to Help">
        <div className="grid gap-6 sm:grid-cols-2">
          <Card title="Attend the Vigil">
            Join the Candlelight Memorial &amp; Solidarity Vigil on Saturday, December
            12, 3&ndash;5 PM at Richmond Public Library Plaza. Bring an LED candle.{" "}
            <Link href={`${base}/vigil`} className="font-medium text-primary underline">
              Event details →
            </Link>
          </Card>
          <Card title="Share Verified Information">
            Misinformation spreads quickly after incidents like this. Share the{" "}
            <Link href={`${base}/timeline`} className="font-medium text-primary underline">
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
            <Link href={`/${locale}/contact`} className="font-medium text-primary underline">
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
