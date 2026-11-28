import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Max Liu - CS @ UofT",
  description: "Max's portfolio site",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={GeistMono.variable}>
        <nav className="bg-black px-4">
          <div className="container mx-auto flex justify-center gap-6 text-sm">
            <Link href="/" className="hover:text-[var(--accent)]">Home</Link>
            <Link href="https://liumax.me/blog" className="hover:text-[var(--accent)]">Blog</Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
