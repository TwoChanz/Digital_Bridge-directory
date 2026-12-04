import type { Metadata } from "next"
import PageShell from "@/components/PageShell"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Field notes and guides on construction technology: drone mapping, reality capture, BIM and digital workflows.",
  alternates: { canonical: "/blog" },
}

const SUBSTACK_URL = "https://substack.com/@digitalblueprint"

export default function BlogPage() {
  return (
    <PageShell
      title="Construction Tech Insights"
      intro="Field notes and guides on drone mapping, reality capture, BIM and digital workflows."
    >
      <div className="rounded-xl border border-blue-200 bg-blue-50 p-6 dark:border-blue-700 dark:bg-blue-900">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Read the newsletter</h2>
        <p className="mb-4">New articles are published on Substack by the founder of Six1Five Studio.</p>
        <a
          href={SUBSTACK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          Read on Substack
        </a>
      </div>
      <p>Articles will also be published here soon.</p>
    </PageShell>
  )
}
