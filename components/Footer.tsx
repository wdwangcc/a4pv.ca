import Link from "next/link";
import { ui, type Locale } from "@/lib/i18n";

export default function Footer({ locale }: { locale: Locale }) {
  const t = ui[locale];

  return (
    <footer className="border-t border-black/10 bg-background">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 text-sm text-foreground/60 sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {new Date().getFullYear()} Action for Public Voice. {t.footer.rights}
        </p>
        <div className="flex flex-wrap gap-6">
          <Link href={`/${locale}/about`} className="hover:text-foreground">
            {t.footer.about}
          </Link>
          <Link href={`/${locale}/about/constitution`} className="hover:text-foreground">
            {t.footer.charter}
          </Link>
          <Link href={`/${locale}/programs`} className="hover:text-foreground">
            {t.footer.programs}
          </Link>
          <Link href={`/${locale}/contact`} className="hover:text-foreground">
            {t.footer.contact}
          </Link>
        </div>
      </div>
    </footer>
  );
}
