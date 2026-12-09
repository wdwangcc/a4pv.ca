import Link from "next/link";
import { ui, type Locale } from "@/lib/i18n";

export default function Footer({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <footer className="border-t-2 border-accent bg-surface-muted">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 text-sm text-foreground/60 sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {new Date().getFullYear()} Action for Public Voice. {t.footer.rights}
        </p>
        <div className="flex flex-wrap gap-6">
          <Link href={`/${locale}/about`} className="hover:text-primary">
            {t.footer.about}
          </Link>
          <Link href={`/${locale}/about/constitution`} className="hover:text-primary">
            {t.footer.charter}
          </Link>
          <Link href={`/${locale}/programs`} className="hover:text-primary">
            {t.footer.programs}
          </Link>
          <Link href={`/${locale}/contact`} className="hover:text-primary">
            {t.footer.contact}
          </Link>
        </div>
      </div>
    </footer>
  );
}
