import Image from "next/image";
import Link from "next/link";
import { ui, type Locale } from "@/lib/i18n";
import LangSwitch from "@/components/LangSwitch";

export default function Header({ locale }: { locale: Locale }) {
  const t = ui[locale];

  const navLinks = [
    { href: `/${locale}/about`, label: t.nav.about },
    { href: `/${locale}/programs`, label: t.nav.programs },
    { href: `/${locale}/jacky-liang`, label: t.nav.jackyLiang },
    { href: `/${locale}/news`, label: t.nav.news },
    { href: `/${locale}/contact`, label: t.nav.contact },
  ];

  return (
    <header className="border-b border-black/10 bg-background">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href={`/${locale}`} className="flex items-center gap-2">
          <Image src="/logo.png" alt="Action for Public Voice" width={160} height={89} priority />
        </Link>
        <nav className="flex flex-wrap items-center gap-6 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-foreground/70 transition hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={`/${locale}/donate`}
            className="rounded-full bg-foreground px-4 py-2 text-background transition hover:opacity-90"
          >
            {t.nav.donate}
          </Link>
          <LangSwitch locale={locale} label={t.langSwitch} />
        </nav>
      </div>
    </header>
  );
}
