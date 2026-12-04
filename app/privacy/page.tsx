import type { Metadata } from "next"
import PageShell from "@/components/PageShell"
import { CONTACT_EMAIL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Constructive Blueprint handles visitor and submission data.",
  alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
  return (
    <PageShell title="Privacy Policy" intro="Last updated: December 3, 2026.">
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">What we collect</h2>
      <p>
        <strong>Visitors:</strong> We use Plausible Analytics. It does not use cookies and does not collect personal
        data. It records page views, referrers, device type and country.
      </p>
      <p>
        <strong>Tool submissions:</strong> When you submit a tool we store the details you enter: tool name, website,
        descriptions, company name, contact email, and any logo or screenshots you upload. We use them only to review
        and publish your listing and to contact you about it.
      </p>
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white pt-4">Where data is stored</h2>
      <p>
        Submissions are stored with our database provider, Supabase. The site is hosted on Vercel. These providers
        process data on our behalf.
      </p>
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white pt-4">Advertising</h2>
      <p>
        If we show ads, the ad provider may use cookies to show relevant ads. You can control cookies in your browser
        settings.
      </p>
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white pt-4">Your choices</h2>
      <p>
        To see, correct or delete data you submitted, email{" "}
        {CONTACT_EMAIL ? (<a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-600 dark:text-blue-400 underline">{CONTACT_EMAIL}</a>) : "the contact form on our Six1Five Studio site"}
        . We do not sell personal data.
      </p>
    </PageShell>
  )
}
