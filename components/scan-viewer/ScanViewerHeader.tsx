import Link from "next/link"
import { Building2 } from "lucide-react"

import ThemeToggle from "@/components/ThemeToggle"

/** Site header for the Scan Viewer pages. Matches the header on the other pages. */
export default function ScanViewerHeader() {
  const linkClass = "text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
  return (
    <header className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-gray-900/95 dark:supports-[backdrop-filter]:bg-gray-900/60 dark:border-gray-800">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <Building2 className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            <span className="text-2xl font-bold text-gray-900 dark:text-white">Digital Blueprint</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className={linkClass}>
              Categories
            </Link>
            <Link href="/scan-viewer" className="font-medium text-blue-600 dark:text-blue-400">
              Scan Viewer
            </Link>
            <Link href="/blog" className={linkClass}>
              Blog
            </Link>
            <Link href="/submit" className={linkClass}>
              Submit Tool
            </Link>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
