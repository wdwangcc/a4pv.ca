export const locales = ["en", "zh"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "zh" : "en";
}

export const ui = {
  en: {
    nav: {
      about: "About",
      programs: "Programs",
      news: "News",
      contact: "Contact",
      donate: "Donate",
    },
    footer: {
      rights: "All rights reserved.",
      about: "About",
      charter: "Our Charter",
      programs: "Programs",
      contact: "Contact",
    },
    langSwitch: "中文",
  },
  zh: {
    nav: {
      about: "关于我们",
      programs: "工作内容",
      news: "新闻动态",
      contact: "联系我们",
      donate: "捐助我们",
    },
    footer: {
      rights: "版权所有。",
      about: "关于我们",
      charter: "本会纲领",
      programs: "工作内容",
      contact: "联系我们",
    },
    langSwitch: "English",
  },
} as const;
