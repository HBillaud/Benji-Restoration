import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Benji Restoration | Historic Construction & Restoration",
  description:
    "Thoughtful construction & restoration rooted in craft, character, and a deep respect for the past. Based in McKinney, Texas.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
      
    </html>
  );
}
