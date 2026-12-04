import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Pricing",
  description: "Listing plans for construction technology vendors: free, verified and sponsored placements.",
  alternates: { canonical: "/pricing" },
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
