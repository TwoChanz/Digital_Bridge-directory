import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ExternalLink } from "lucide-react"

import { Button } from "@/components/ui/button"
import ScanViewer from "@/components/scan-viewer/ScanViewer"
import ScanViewerHeader from "@/components/scan-viewer/ScanViewerHeader"
import { SIX1FIVE_STUDIO_URL, getPublishedSample, getPublishedSamples } from "@/lib/scan-samples"
import { formatBytes } from "@/lib/scan-viewer"

type Params = { slug: string }

// Only published samples get a page. Others return 404.
export const dynamicParams = false

export function generateStaticParams(): Params[] {
  return getPublishedSamples().map((sample) => ({ slug: sample.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const sample = getPublishedSample(slug)
  if (!sample) return { title: "Scan not found | Digital Blueprint" }
  return {
    title: `${sample.title} - Scan Viewer | Digital Blueprint`,
    description: `${sample.summary} Captured by Six1Five Studio. View it in your browser or in VR.`,
  }
}

export default async function SampleScanPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const sample = getPublishedSample(slug)
  if (!sample) notFound()

  return (
    <div className="min-h-screen bg-background">
      <ScanViewerHeader />

      <main className="container mx-auto space-y-6 px-4 py-8">
        <Link
          href="/scan-viewer"
          className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          Back to Scan Viewer
        </Link>

        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{sample.title}</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">{sample.summary}</p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-500">
              {sample.location} · {sample.captureDate}
              {sample.fileSizeBytes ? ` · ${formatBytes(sample.fileSizeBytes)} download` : ""}
            </p>
          </div>
          <Button asChild variant="outline" className="dark:border-gray-600 dark:text-gray-300">
            <a href={SIX1FIVE_STUDIO_URL} target="_blank" rel="noopener noreferrer">
              Captured by Six1Five Studio
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>

        <ScanViewer
          source={{ type: "url", url: sample.fileUrl, fileName: sample.fileName, sizeBytes: sample.fileSizeBytes }}
        />
      </main>
    </div>
  )
}
