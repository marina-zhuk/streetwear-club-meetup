import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import { ClubStateProvider } from "@/hooks/useClubState";
import { LanguageProvider } from "@/hooks/useLanguage";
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
  title: "Streetwear Club Meetup",
  description:
    "Telegram Mini App style MVP for streetwear meetups, drops, loyalty, referrals, and audience segmentation.",
};

export const viewport: Viewport = {
  themeColor: "#070707",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <LanguageProvider>
          <ClubStateProvider>
            <AppShell>{children}</AppShell>
          </ClubStateProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
