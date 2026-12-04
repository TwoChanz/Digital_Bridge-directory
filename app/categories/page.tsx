import type { Metadata } from "next"
import Link from "next/link"
import PageShell from "@/components/PageShell"
import { getCategories } from "@/lib/tools"

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse construction technology tools by category: BIM, drone mapping, AR/VR, estimating and more.",
  alternates: { canonical: "/categories" },
}

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <PageShell title="Categories" intro="Browse construction technology tools by specialty.">
      {categories.length === 0 ? (
        <p>Categories are being updated. Please check back soon.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {categories.map((category) => (
            <li key={category.id}>
              <Link
                href={`/category/${category.slug}`}
                className="block rounded-lg border p-4 hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
              >
                <span className="block text-lg font-semibold text-gray-900 dark:text-white">{category.name}</span>
                {category.description ? (
                  <span className="block text-sm text-gray-600 dark:text-gray-400 mt-1">{category.description}</span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  )
}
