import type { Metadata } from "next";
import Section from "@/components/Section";
import TopicNav from "@/components/TopicNav";

export const metadata: Metadata = {
  title: "Timeline | Justice for Jacky Liang | Action for Public Voice",
};

interface TimelineEntry {
  date: string;
  event: string;
  source: string;
}

const TIMELINE: TimelineEntry[] = [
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
    source: "Wikipedia, citing CBS News, Gothamist, World Journal, SF Chronicle, CBS Chicago, Newsweek",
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

export default function TimelinePage() {
  return (
    <>
      <TopicNav active="/jacky-liang/timeline" />

      <Section eyebrow="Timeline" title="A Sourced Record of the Case">
        <p className="mb-8 max-w-2xl text-foreground/70">
          Dates and details below are drawn from public news reporting. Facts are
          still developing — some sources disagree on minor details (e.g. exact ages
          or dollar figures), and this page will be updated as more verified
          information becomes available. We do not name the minors involved as
          suspects, in line with most news coverage.
        </p>

        <ol className="relative flex flex-col gap-8 border-l border-black/10 pl-6">
          {TIMELINE.map((entry) => (
            <li key={entry.date} className="relative">
              <span className="absolute -left-[1.6rem] top-1 h-2.5 w-2.5 rounded-full bg-foreground" />
              <p className="mb-1 text-sm font-semibold text-foreground/50">
                {entry.date}
              </p>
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
