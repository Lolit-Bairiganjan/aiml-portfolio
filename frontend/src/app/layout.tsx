import "./globals.css";
import Navbar from "@/components/Navbar";
import { Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
})

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
})

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-linear-to-b from-[#0c0a09] via-[#1c1917] to-[#0c0a09] text-stone-100 font-sans bg-local">
        <Navbar/>
        {children}
      </body>
    </html>
  );
}
