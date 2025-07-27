import type { Metadata } from "next";
import { Atkinson_Hyperlegible } from "next/font/google";
import "./globals.css";
import Header from "@/components/parts/Header/Header";

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", '700'],
  variable: "--font-atkinson"
})

export const metadata: Metadata = {
  title: "WTM: Best countries for immigration",
  description: "Find out best countries in the world to immigrate with WTM index weighted by 20+ criteria. ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        
      </head>
      <body className={`${atkinson.className} ${atkinson.variable}`}>
        <Header/>
        {children}

      </body>
    </html>
  );
}
