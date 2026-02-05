import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Level Gold Floor Routine Guide ✨ | Perfect Your Gymnastics Floor",
  description: "The ultimate guide for Level Gold gymnasts to perfect floor routine techniques. Tips on pointed toes, straight legs, landings, music, and scoring.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
