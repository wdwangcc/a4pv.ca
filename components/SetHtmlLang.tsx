"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function SetHtmlLang() {
  const pathname = usePathname();

  useEffect(() => {
    const locale = pathname.startsWith("/zh") ? "zh" : "en";
    document.documentElement.lang = locale;
  }, [pathname]);

  return null;
}
