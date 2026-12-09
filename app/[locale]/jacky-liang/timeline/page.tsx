import type { Metadata } from "next";
import Section from "@/components/Section";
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
        ? "事件时间线 | 为梁杰财伸张正义 | 民声行动会"
        : "Timeline | Justice for Jacky Liang | Action for Public Voice",
  };
}

interface TimelineEntry {
  date: string;
  event: string;
  source: string;
}

const TIMELINE_EN: TimelineEntry[] = [
  {
    date: "Nov 25, 2026 (~9:20 PM)",
    event:
      "Jacky Jie Cai Liang is attacked on a northbound D train in Brooklyn and at Fort Hamilton Parkway station, reportedly after a hat was knocked off his head. He is taken to Maimonides Medical Center with severe head trauma and undergoes emergency brain surgery.",
    source: "Wikipedia; NBC News",
  },
  {
    date: "Nov 27, 2026",
    event: "A 12-year-old boy is arrested in connection with the attack.",
    source: "Wikipedia, citing ABC News",
  },
  {
    date: "Dec 1, 2026",
    event:
      "A 17-year-old is arrested and arraigned. Prosecutors say Liang has a fractured skull and is likely to be declared brain dead within two days.",
    source: "Wikipedia, citing World Journal, Fox",
  },
  {
    date: "Dec 2, 2026",
    event:
      "A 15-year-old girl is arrested. NYC Mayor Zohran Mamdani calls the assault \"horrific and despicable.\"",
    source: "Wikipedia, citing ABC News, Newsweek",
  },
  {
    date: "Dec 4, 2026",
    event:
      "Liang is pronounced dead at 12:29 PM; his family chooses organ donation. Brooklyn DA Eric Gonzalez announces a grand jury indictment of the 17-year-old on second-degree attempted murder. The 15-year-old is rearrested after police determine she was a bystander. Mayor Mamdani visits the family and posts a statement in English and Chinese. A GoFundMe for the family passes $960,000 by evening.",
    source: "Wikipedia, citing World Journal, CBS News, ABC News, Newsweek",
  },
  {
    date: "Dec 5, 2026",
    event:
      "The Medical Examiner rules the death a homicide from blunt force head injuries. A march of an estimated 10,000+ people crosses from Cadman Plaza over the Brooklyn Bridge to City Hall. A candlelight vigil is held on the steps of San Francisco City Hall, and a rally takes place in Chicago's Chinatown. The GoFundMe passes $2 million from over 37,000 donors by afternoon.",
    source:
      "Wikipedia, citing CBS News, Gothamist, World Journal, SF Chronicle, CBS Chicago, Newsweek",
  },
  {
    date: "Dec 6, 2026",
    event:
      "China's Ministry of Foreign Affairs confirms Liang's Chinese citizenship and calls for the case to be \"handled fairly\" with the perpetrator \"severely punished\"; the Chinese Consulate General in New York echoes the call.",
    source: "Wikipedia, citing China Daily",
  },
  {
    date: "Dec 7, 2026",
    event:
      "At a news conference and court hearings, the 17-year-old's charges are upgraded to second-degree murder, first-degree manslaughter, second-degree attempted murder, and first-degree assault. The younger suspect (now 13) is charged in family court with two counts of second-degree murder and first-degree manslaughter and held in non-secure detention; the 15-year-old is charged with three misdemeanors and held in custody.",
    source: "NBC News",
  },
  {
    date: "Dec 12, 2026 (upcoming)",
    event:
      "Action for Public Voice and community partners host a Candlelight Memorial & Solidarity Vigil at Richmond Public Library Plaza, Richmond, BC — part of a broader wave of vigils across North America.",
    source: "Event organized by Action for Public Voice",
  },
  {
    date: "Dec 14, 2026 (scheduled)",
    event:
      "The 17-year-old is expected to be arraigned on the upgraded murder charges, with a retention hearing on whether the case stays in adult court.",
    source: "NBC News; Wikipedia, citing The Independent, NBC New York",
  },
];

const TIMELINE_ZH: TimelineEntry[] = [
  {
    date: "2026年11月25日（约晚9:20）",
    event:
      "梁杰财在布鲁克林一列北行的D线地铁车厢及 Fort Hamilton Parkway 站遭到袭击，据报起因是帽子被打落。他被送往 Maimonides 医疗中心，伤势严重，接受紧急脑部手术。",
    source: "维基百科；NBC News",
  },
  {
    date: "11月27日",
    event: "一名12岁男孩因涉嫌此案被捕。",
    source: "维基百科，引用 ABC News",
  },
  {
    date: "12月1日",
    event: "一名17岁嫌犯被捕并出庭受审。检方称梁杰财颅骨骨折，预计两天内可能被宣告脑死亡。",
    source: "维基百科，引用《世界日报》、Fox",
  },
  {
    date: "12月2日",
    event: "一名15岁女孩被捕。纽约市长 Zohran Mamdani 称此次袭击“令人发指”。",
    source: "维基百科，引用 ABC News、Newsweek",
  },
  {
    date: "12月4日",
    event:
      "梁杰财于中午12:29被宣告死亡；家属选择器官捐赠。布鲁克林地区检察官 Eric Gonzalez 宣布大陪审团以二级谋杀未遂罪起诉该17岁嫌犯。警方认定15岁女孩为旁观者后将其重新拘留。市长 Mamdani 探望家属并以中英双语发表声明。当晚家属的 GoFundMe 筹款已超过96万美元。",
    source: "维基百科，引用《世界日报》、CBS News、ABC News、Newsweek",
  },
  {
    date: "12月5日",
    event:
      "法医将死因定性为他杀，系头部钝器外伤。一场估计超过一万人的游行从 Cadman Plaza 跨越布鲁克林大桥抵达市政厅。旧金山市政厅台阶举行烛光悼念活动，芝加哥唐人街亦举行集会。当天下午 GoFundMe 筹款已超过200万美元，捐款人数超过3.7万。",
    source: "维基百科，引用 CBS News、Gothamist、《世界日报》、旧金山纪事报、CBS芝加哥、Newsweek",
  },
  {
    date: "12月6日",
    event:
      "中国外交部确认梁杰财的中国公民身份，呼吁案件“公正处理”、“严惩凶手”；中国驻纽约总领馆也发出同样呼吁。",
    source: "维基百科，引用《中国日报》",
  },
  {
    date: "12月7日",
    event:
      "在新闻发布会及法庭听证中，该17岁嫌犯的指控升级为二级谋杀、一级过失杀人、二级谋杀未遂及一级人身伤害。较年幼的嫌犯（现年13岁）被少年法庭以两项二级谋杀及一项一级过失杀人罪起诉，获准非拘禁性收容；15岁女孩被控三项轻罪并被拘留。",
    source: "NBC News",
  },
  {
    date: "12月12日（即将举行）",
    event:
      "民声行动会与社区合作伙伴将在列治文图书馆广场举行烛光悼念与声援活动 — 这是北美各地悼念活动浪潮的一部分。",
    source: "民声行动会主办活动",
  },
  {
    date: "12月14日（预定）",
    event: "该17岁嫌犯预计将就升级后的谋杀指控出庭，并举行是否维持成人法庭管辖的听证会。",
    source: "NBC News；维基百科，引用 The Independent、NBC New York",
  },
];

export default async function TimelinePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const base = `/${locale}/jacky-liang`;
  const timeline = locale === "zh" ? TIMELINE_ZH : TIMELINE_EN;

  if (locale === "zh") {
    return (
      <>
        <TopicNav locale={locale} active={`${base}/timeline`} />

        <Section eyebrow="时间线" title="有据可查的事件记录">
          <p className="mb-8 max-w-2xl text-foreground/70">
            以下日期与细节均来自公开新闻报道。案情仍在发展中 &mdash;
            部分来源在具体细节（如年龄或金额）上存在差异，本页会随着更多经核实的信息更新。与大多数新闻报道一致，我们不公开涉案未成年人的姓名。
          </p>

          <ol className="relative flex flex-col gap-8 border-l border-black/10 pl-6">
            {timeline.map((entry) => (
              <li key={entry.date} className="relative">
                <span className="absolute -left-[1.6rem] top-1 h-2.5 w-2.5 rounded-full bg-foreground" />
                <p className="mb-1 text-sm font-semibold text-foreground/50">{entry.date}</p>
                <p className="mb-1 text-foreground/80">{entry.event}</p>
                <p className="text-xs text-foreground/40">来源：{entry.source}</p>
              </li>
            ))}
          </ol>

          <p className="mt-10 max-w-2xl text-sm text-foreground/50">
            上述内容主要参考维基百科的
            {" "}
            <a
              href="https://en.wikipedia.org/wiki/Killing_of_Jacky_Jie_Cai_Liang"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              相关词条
            </a>{" "}
            以及{" "}
            <a
              href="https://www.nbcnews.com/news/us-news/charges-17-year-old-subway-attack-brooklyn-chef-upgraded-murder-rcna613351"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              NBC News（2026年12月7日）
            </a>
            。转发前请与原始报道核实细节。
          </p>
        </Section>
      </>
    );
  }

  return (
    <>
      <TopicNav locale={locale} active={`${base}/timeline`} />

      <Section eyebrow="Timeline" title="A Sourced Record of the Case">
        <p className="mb-8 max-w-2xl text-foreground/70">
          Dates and details below are drawn from public news reporting. Facts are
          still developing — some sources disagree on minor details (e.g. exact ages
          or dollar figures), and this page will be updated as more verified
          information becomes available. We do not name the minors involved as
          suspects, in line with most news coverage.
        </p>

        <ol className="relative flex flex-col gap-8 border-l border-black/10 pl-6">
          {timeline.map((entry) => (
            <li key={entry.date} className="relative">
              <span className="absolute -left-[1.6rem] top-1 h-2.5 w-2.5 rounded-full bg-foreground" />
              <p className="mb-1 text-sm font-semibold text-foreground/50">{entry.date}</p>
              <p className="mb-1 text-foreground/80">{entry.event}</p>
              <p className="text-xs text-foreground/40">Source: {entry.source}</p>
            </li>
          ))}
        </ol>

        <p className="mt-10 max-w-2xl text-sm text-foreground/50">
          Primary sources referenced above include Wikipedia&apos;s{" "}
          <a
            href="https://en.wikipedia.org/wiki/Killing_of_Jacky_Jie_Cai_Liang"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            article on the case
          </a>{" "}
          and{" "}
          <a
            href="https://www.nbcnews.com/news/us-news/charges-17-year-old-subway-attack-brooklyn-chef-upgraded-murder-rcna613351"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            NBC News, Dec 7, 2026
          </a>
          . Please verify details against primary reporting before resharing.
        </p>
      </Section>
    </>
  );
}
