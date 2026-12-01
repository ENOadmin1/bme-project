import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BME — Body Mind Energy",
  description: "BME helps you build strength, move better, reduce stress, and develop lifelong healthy habits through aerobics, strength training, yoga, wellness talks, and practical gym education.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
