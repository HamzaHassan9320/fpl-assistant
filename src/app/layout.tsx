import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FPL Assistant",
  description: "Fantasy Premier League helper",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans min-h-screen bg-background text-foreground`}
      >
        <header className="p-4 bg-gray-800 text-white">
          <h1 className="text-xl font-bold">FPL Assistant</h1>
          {/* TODO: add nav links */}
        </header>
        <main className="p-4">{children}</main>
      </body>
    </html>
  );
}
