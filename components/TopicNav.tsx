import Link from "next/link";

const TABS = [
  { href: "/jacky-liang", label: "Overview" },
  { href: "/jacky-liang/timeline", label: "Timeline" },
  { href: "/jacky-liang/vigil", label: "Vigil Event" },
  { href: "/jacky-liang/get-involved", label: "Get Involved" },
];

export default function TopicNav({ active }: { active: string }) {
  return (
    <div className="border-b border-black/10 bg-black/[0.02]">
      <nav className="mx-auto flex max-w-5xl gap-6 overflow-x-auto px-6 py-3 text-sm">
        {TABS.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            className={
              tab.href === active
                ? "whitespace-nowrap font-semibold text-foreground"
                : "whitespace-nowrap text-foreground/60 hover:text-foreground"
            }
          >
            {tab.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
