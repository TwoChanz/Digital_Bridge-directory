import type { Metadata } from "next"
import type { ReactNode } from "react"

export const metadata: Metadata = {
  title: "Submit a Tool",
  description: "Submit your construction technology tool for review and listing.",
  alternates: { canonical: "/submit" },
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
