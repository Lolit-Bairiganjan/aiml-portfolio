import "./globals.css";
import Navbar from "@/components/Navbar";
import { Syne, Space_Grotesk, JetBrains_Mono } from "next/font/google";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-linear-to-b from-[#0c0a09] via-[#1c1917] to-[#0c0a09] text-stone-100 font-sans bg-local">
        <Navbar/>
        {children}
      </body>
    </html>
  );
}
