import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { MotionProvider } from '@/components/motion-provider'
import { CustomCursor } from '@/components/custom-cursor'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
})

export const metadata: Metadata = {
  title: "Atharva Soundankar | AI Engineer & Data Scientist",
  description:
    "AI & Data Engineer specializing in Python, Machine Learning, Big Data, and scalable AI systems. Building intelligent pipelines from raw data to production.",
  keywords: [
    "AI Engineer",
    "Data Scientist",
    "Python",
    "Machine Learning",
    "Big Data",
    "Vector Databases",
    "Atharva Soundankar",
  ],
  authors: [{ name: "Atharva Soundankar" }],
  creator: "Atharva Soundankar",
  openGraph: {
    type: "website",
    title: "Atharva Soundankar | AI Engineer & Data Scientist",
    description: "Building intelligent systems, one dataset at a time.",
    url: "https://atharvasoundankar.vercel.app",
    siteName: "Atharva Soundankar Portfolio",
    images: [
      {
        url: "/images/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Atharva Soundankar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atharva Soundankar | AI Engineer & Data Scientist",
    description: "Building intelligent systems, one dataset at a time.",
    creator: "@Atharva3895",
    images: ["/images/profile.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#0D0D0D',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <CustomCursor />
        <MotionProvider>
          {children}
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  )
}
