import type { Metadata } from "next"
import Link from "next/link"
import PageShell from "@/components/PageShell"

export const metadata: Metadata = {
  title: "About",
  description:
    "Constructive Blueprint is a hand-reviewed directory of construction technology, built by Six1Five Studio in Middle Tennessee.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <PageShell
      title="About Constructive Blueprint"
      intro="A short list of construction technology tools, reviewed by people who use them on real job sites."
    >
      <p>
        Constructive Blueprint helps architecture, engineering and construction teams find software and hardware for
        BIM, drone mapping, reality capture, estimating, project management and field work.
      </p>
      <p>
        The site is built and run by{" "}
        <a
          href="https://six1fivestudio.com"
          className="text-blue-600 dark:text-blue-400 underline"
          rel="noopener"
        >
          Six1Five Studio
        </a>
        , a drone and reality capture company in Middle Tennessee. We list tools we use or have tested ourselves.
      </p>
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white pt-4">How listings work</h2>
      <p>
        Every submission is reviewed by hand before it goes live. Free listings stay free. Some listings are sponsored.
        Sponsored listings are always marked.
      </p>
      <p>
        Want your tool listed? <Link href="/submit" className="text-blue-600 dark:text-blue-400 underline">Submit it here</Link>{" "}
        or <Link href="/contact" className="text-blue-600 dark:text-blue-400 underline">contact us</Link>.
      </p>
    </PageShell>
  )
}
