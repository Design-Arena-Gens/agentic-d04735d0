import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "السلام عليكم",
  description: "Landing page greeting visitors in Arabic."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
