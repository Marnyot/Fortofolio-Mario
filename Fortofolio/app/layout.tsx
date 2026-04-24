import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from "next/font/google"
import type { Metadata } from "next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { GSAPProvider } from "@/components/animations/GSAPProvider"
import { cn } from "@/lib/utils"

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["800"],
  variable: "--font-display",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Mario Valentino Ardhana — Fullstack Developer",
  description:
    "I build web apps and data-driven tools for businesses. Informatics student at Universitas Sebelas Maret.",
  keywords: [
    "fullstack developer",
    "web developer",
    "freelance",
    "Next.js",
    "React",
    "Indonesia",
  ],
  authors: [{ name: "Mario Valentino Ardhana" }],
  openGraph: {
    title: "Mario Valentino Ardhana — Fullstack Developer",
    description: "I build web apps and data-driven tools for businesses.",
    url: "https://mario-portfolio.vercel.app",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        plusJakartaSans.variable,
        dmSans.variable,
        jetbrainsMono.variable
      )}
    >
      <body>
        <GSAPProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </GSAPProvider>
      </body>
    </html>
  )
}
