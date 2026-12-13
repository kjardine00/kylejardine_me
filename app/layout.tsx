import type { Metadata } from "next";
import { DM_Sans, Permanent_Marker } from "next/font/google";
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
  title: "Kyle Jardine",
  description: "I make games and websites. Watch me figure it out.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="emptyjar0"
      className={`${dmSans.variable} ${permanentMarker.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-base-100 font-sans text-base text-base-content">
        {children}
      </body>
    </html>
  );
}
