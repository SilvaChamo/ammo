import type { Metadata } from "next";
import { Play } from "next/font/google";
import "./globals.css";

const fonte = Play({
  variable: "--font-fonte",
  weight: ["400", "700"],
  subsets: ["latin"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "AMMO – Associação dos Músicos Moçambicanos",
  description: "A plataforma dos músicos moçambicanos: divulgar, ganhar e cuidar da carreira.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-MZ"
      data-scroll-behavior="smooth"
      className={`${fonte.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
