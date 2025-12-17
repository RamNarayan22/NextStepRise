import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ClerkProvider } from "@clerk/nextjs"
import Provider from "./provider"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const prague = {
  name: "Prague",
  variable: "--font-prague",
}

export const metadata: Metadata = {
  title: "NextStepRise- AI Career Coach",
  description: "NextStepRise- AI Career Coach",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning className="dark">
        <head>
          <link href="https://fonts.cdnfonts.com/css/prague" rel="stylesheet" />
        </head>
        <body suppressHydrationWarning className={`${inter.variable} font-sans antialiased dark`}>
          <Provider>
            {children}
          </Provider>
        </body>
      </html>
    </ClerkProvider>
  )
}
