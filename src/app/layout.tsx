import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Source_Sans_3 } from "next/font/google";



export const metadata: Metadata = {
  title: 'FitFlow | Your Personal Fitness Journey Tracker',
  description: 'Personalized workouts, real-time progress tracking, and community support in one app. Start your transformation with FitFlow.',
  keywords: ["fitness app, workout tracker, gym progress, fitness community"],
  openGraph: {
    "title": "FitFlow | Your Personal Fitness Journey Tracker",
    "description": "Start your personalized fitness transformation with real-time tracking and expert support.",
    "siteName": "FitFlow",
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image"
  },
};

const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans-3",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${sourceSans3.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
