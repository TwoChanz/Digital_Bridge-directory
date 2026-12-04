import type { ReactNode } from "react"
import Link from "next/link"
import { Building2 } from "lucide-react"
import ThemeToggle from "@/components/ThemeToggle"
import { SITE_NAME } from "@/lib/site"


interface PageShellProps {
  title: string
  intro?: string
  children: ReactNode
}

const navLinks: ReadonlyArray<{ href: string; label: string }> = [
  { href: "/categories", label: "Categories" },
  { href: "/blog", label: "Blog" },
  { href: "/submit", label: "Submit Tool" },
]

const footerLinks: ReadonlyArray<{ href: string; label: string }> = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
]

/**
 * Shared layout for simple content pages (About, Contact, Privacy, Terms, Categories).
 * Uses a <main> landmark so screen readers can jump to the content.
 */
export default function PageShell({ title, intro, children }: PageShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-white dark:bg-gray-900 dark:border-gray-800">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Building2 className="h-8 w-8 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <span className="text-2xl font-bold text-gray-900 dark:text-white">{SITE_NAME}</span>
          </Link>
          <nav aria-label="Main" className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="main" className="container mx-auto px-4 py-12 max-w-3xl">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{title}</h1>
        {intro ? <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">{intro}</p> : null}
        <div className="space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed">{children}</div>
      </main>

      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row md:justify-between gap-4">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}, a Six1Five Studio project.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white py-1">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  )
}
