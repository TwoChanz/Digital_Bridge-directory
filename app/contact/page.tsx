import type { Metadata } from "next"
import PageShell from "@/components/PageShell"
import { CONTACT_EMAIL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Constructive Blueprint about listings, sponsorships or corrections.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return (
    <PageShell
      title="Contact"
      intro="Questions about a listing, a correction, or sponsorship? Send an email."
    >
      <p>
        Email:{" "}
        {CONTACT_EMAIL ? (<a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-600 dark:text-blue-400 underline">{CONTACT_EMAIL}</a>) : "the contact form on our Six1Five Studio site"}
      </p>
      <p>We read every message and usually reply within two business days.</p>
      <p>To add a tool, use the submission form. It sends your details straight to our review queue.</p>
    </PageShell>
  )
}
