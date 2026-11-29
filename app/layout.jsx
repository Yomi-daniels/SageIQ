import "./globals.css"
import "./siq.css"
import { Inter, Sora, Geist_Mono } from "next/font/google"
import CookieConsent from "@/components/CookieConsent"
import LegalModals from "@/components/site/LegalModals"
import { EnrollProvider } from "@/components/site/EnrollContext"
import { PrivacyProvider } from "@/context/PrivacyContext"
import { TermsProvider } from "@/context/TermsContext"
import { CookieProvider } from "@/context/CookieContext"

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-inter", display: "swap" })
const sora = Sora({ subsets: ["latin"], weight: ["200", "300", "400", "600", "700"], variable: "--font-sora", display: "swap" })
const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-geist-mono", display: "swap" })

export const metadata = {
  title: "Sage IQ - Smart AI Automation Platform",
  description:
    "Sage IQ helps you automate tasks, generate ideas, and streamline your workflow using the power of AI.",
  openGraph: {
    title: "Sage IQ - Smart AI Automation Platform",
    description:
      "Automate tasks, generate content, and make data-driven decisions with Sage IQ — your personal AI assistant for business growth.",
    url: "https://sageiq.com", // replace with your actual domain
    siteName: "Sage IQ",
    images: [{ url: "/sagelogo.png", width: 1200, height: 630, alt: "Sage IQ Preview" }],
    type: "website",
  },
  icons: { icon: "/favicon.ico" },
}

export const viewport = {
  themeColor: "#0E0C15",
  colorScheme: "dark",
  viewportFit: "cover",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} ${geistMono.variable}`}>
      <body>
        <PrivacyProvider>
          <TermsProvider>
            <CookieProvider>
              <EnrollProvider>
                {children}
                <CookieConsent />
                <LegalModals />
              </EnrollProvider>
            </CookieProvider>
          </TermsProvider>
        </PrivacyProvider>
      </body>
    </html>
  )
}
