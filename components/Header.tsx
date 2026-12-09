import Image from "next/image";
import Link from "next/link";
import { ui, type Locale } from "@/lib/i18n";
import LangSwitch from "@/components/LangSwitch";
import MobileNav from "@/components/MobileNav";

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
    <header className="relative border-b-2 border-accent bg-background">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4">
        <Link href={`/${locale}`} className="flex shrink-0 items-center gap-2">
          <Image
            src="/logo.png"
            alt="Action for Public Voice"
            width={160}
            height={89}
            priority
            className="h-auto w-28 sm:w-36"
          />
        </Link>

        <nav className="hidden flex-wrap items-center gap-6 text-sm md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-foreground/70 transition hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={`/${locale}/donate`}
            className="rounded-full bg-primary px-4 py-2 text-white transition hover:bg-primary-dark"
          >
            {t.nav.donate}
          </Link>
          <LangSwitch locale={locale} label={t.langSwitch} />
        </nav>

        <MobileNav
          locale={locale}
          navLinks={navLinks}
          donateHref={`/${locale}/donate`}
          donateLabel={t.nav.donate}
          langLabel={t.langSwitch}
        />
      </div>
    </header>
  );
}
