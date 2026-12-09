"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { otherLocale, type Locale } from "@/lib/i18n";

export default function LangSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const other = otherLocale(locale);
  const rest = pathname.replace(/^\/(en|zh)/, "");
  const href = `/${other}${rest}`;

  return (
    <Link
      href={href}
      className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-medium text-foreground/70 transition hover:border-black/30 hover:text-foreground"
    >
      {label}
    </Link>
  );
}
