import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Joseph Ekundayo Michael — Full-Stack Software Engineer",
  description: "Portfolio of Joseph Ekundayo Michael. Builder of DAYTONA-tec and ShopCraft SaaS.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${mono.variable} bg-[#09090B] text-zinc-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}