import type { Metadata } from "next"
import PageShell from "@/components/PageShell"
import { CONTACT_EMAIL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms for using Constructive Blueprint and submitting tool listings.",
  alternates: { canonical: "/terms" },
}

export default function TermsPage() {
  return (
    <PageShell title="Terms of Service" intro="Last updated: December 3, 2026.">
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Using the site</h2>
      <p>
        Constructive Blueprint gives general information about construction technology. We try to keep it correct, but
        we do not guarantee it. Check prices, features and licenses with the vendor before you buy.
      </p>
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white pt-4">Submitting a tool</h2>
      <p>
        You must have the right to submit the tool details, logo and images you send. We may edit, decline or remove
        any listing at our discretion. Submitting a tool does not guarantee it will be listed.
      </p>
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white pt-4">Sponsored listings</h2>
      <p>
        Paid and sponsored listings are marked. Payment buys placement, not a positive review.
      </p>
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white pt-4">Liability</h2>
      <p>
        The site is provided as is. To the extent the law allows, we are not liable for losses from using it or from
        third-party tools and links.
      </p>
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white pt-4">Contact</h2>
      <p>
        Questions: {" "}
        {CONTACT_EMAIL ? (<a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-600 dark:text-blue-400 underline">{CONTACT_EMAIL}</a>) : "the contact form on our Six1Five Studio site"}
      </p>
    </PageShell>
  )
}
