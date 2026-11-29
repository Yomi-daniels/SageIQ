"use client"

import dynamic from "next/dynamic"
import { usePrivacy } from "@/context/PrivacyContext"
import { useTerms } from "@/context/TermsContext"
import { useCookie } from "@/context/CookieContext"

// The policy modals (and framer-motion, which they use) only download when someone opens one.
const PrivacyPolicy = dynamic(() => import("@/components/PrivacyPolicy"), { ssr: false })
const TermsOfService = dynamic(() => import("@/components/TermsOfService"), { ssr: false })
const CookiePolicy = dynamic(() => import("@/components/CookiePolicy"), { ssr: false })

export default function LegalModals() {
  const { isPrivacyOpen } = usePrivacy()
  const { isTermsOpen } = useTerms()
  const { isCookieOpen } = useCookie()
  return (
    <>
      {isPrivacyOpen && <PrivacyPolicy />}
      {isTermsOpen && <TermsOfService />}
      {isCookieOpen && <CookiePolicy />}
    </>
  )
}
