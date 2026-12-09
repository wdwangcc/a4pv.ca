import Link from "next/link";
import type { Locale } from "@/lib/i18n";

const LABELS: Record<Locale, { overview: string; timeline: string; vigil: string; getInvolved: string }> = {
  en: {
    overview: "Overview",
    timeline: "Timeline",
    vigil: "Vigil Event",
    getInvolved: "Get Involved",
  },
  zh: {
    overview: "概述",
    timeline: "事件时间线",
    vigil: "烛光悼念活动",
    getInvolved: "参与方式",
  },
};

export default function TopicNav({ locale, active }: { locale: Locale; active: string }) {
  const t = LABELS[locale];
  const base = `/${locale}/jacky-liang`;
  const tabs = [
    { href: base, label: t.overview },
    { href: `${base}/timeline`, label: t.timeline },
    { href: `${base}/vigil`, label: t.vigil },
    { href: `${base}/get-involved`, label: t.getInvolved },
  ];

  return (
    <div className="border-b border-black/10 bg-surface-muted">
      <nav className="mx-auto flex max-w-5xl gap-6 overflow-x-auto px-6 py-3 text-sm">
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className={
              tab.href === active
                ? "whitespace-nowrap border-b-2 border-primary pb-1 font-semibold text-primary"
                : "whitespace-nowrap border-b-2 border-transparent pb-1 text-foreground/60 hover:text-primary"
            }
          >
            {tab.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
