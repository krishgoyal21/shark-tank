import type { Metadata } from "next";
import "./globals.css";
import "./event.css";
import "./dashboard.css";
import "./auth.css";
import "./motion.css";
import "./bomb-theme.css";
import "./cursor.css";
import "./responsive-fixes.css";
import "./contrast-fixes.css";

export const metadata: Metadata = {
  title: "MERI E-Cell Shark Tank — From Idea to Investment",
  description: "A two-day inter-college entrepreneurship battle by MERI E-Cell.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
