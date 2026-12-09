import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SetHtmlLang from "@/components/SetHtmlLang";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Action for Public Voice",
  description:
    "Action for Public Voice (APV) is a non-profit organization dedicated to serving our community.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <SetHtmlLang />
        {children}
      </body>
    </html>
  );
}
