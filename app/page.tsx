import Link from "next/link";
import { defaultLocale } from "@/lib/i18n";

export default function RootRedirectPage() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=/${defaultLocale}`} />
      <p className="p-6">
        Redirecting to <Link href={`/${defaultLocale}`}>/{defaultLocale}</Link>
        &nbsp;&middot;&nbsp;
        <Link href="/zh">中文</Link>
      </p>
    </>
  );
}
