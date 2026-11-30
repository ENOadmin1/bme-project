import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BME — Body Mind Energy",
  description: "Yoga, personal training, coach-led programs, and a stronger community.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
