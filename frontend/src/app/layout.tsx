import "./globals.css";
import Navbar from "@/components/Navbar";
import ThemeProvider from "@/components/ThemeProvider";
import { Syne, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "@flaticon/flaticon-uicons/css/brands/all.css";
import ThemeToggle from "@/components/ThemeToggle";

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
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink-muted font-sans">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <header className="sticky top-4 z-50 flex justify-center gap-3 sm:gap-4">
            <Navbar/>
            <ThemeToggle/>
          </header>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
