import type { Metadata } from "next";
import { DM_Sans, Permanent_Marker } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-dm-sans",
  display: "swap",
});

const permanentMarker = Permanent_Marker({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-permanent-marker",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kylejardine.me"),
  title: "Kyle Jardine | Games and websites, in progress",
  description:
    "Kyle Jardine is a web developer and indie game maker. Follow along as things get built.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="emptyjar0"
      className={`${dmSans.variable} ${permanentMarker.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-base-100 font-sans text-base text-base-content">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
