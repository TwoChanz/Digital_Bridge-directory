/**
 * Six1Five Studio sample scans for the Scan Viewer.
 *
 * How to publish a sample:
 *   1. Clean and compress the scan (SOG/SPZ for splats, GLB with Meshopt
 *      for meshes). Keep each file at about 20 to 60 MB.
 *   2. Upload it (for example to a Vercel Blob store) and paste the public
 *      HTTPS URL into `fileUrl`.
 *   3. Set `published: true`.
 *
 * A sample shows on /scan-viewer, gets its own /scan-viewer/[slug] page and
 * gets a "See an example" button on matching tool listings ONLY when it is
 * published and has a fileUrl. Link a tool slug in `capturedWithToolSlugs`
 * only when the scan was really made with that tool.
 *
 * Do not publish a client's site without the site owner's permission.
 */

import { getScanKind, type ScanKind } from "@/lib/scan-viewer"

export const SIX1FIVE_STUDIO_URL = "https://six1fivestudio.com"

export type ScanSample = {
  /** URL segment for /scan-viewer/[slug]. */
  slug: string
  title: string
  summary: string
  /** Human-readable capture date, for example "Nov 21, 2026". */
  captureDate: string
  location: string
  /** Public HTTPS URL of the compressed scan file, or null until uploaded. */
  fileUrl: string | null
  /** File name used to detect the format, for example "chaney-blvd.glb". */
  fileName: string
  /** Approximate download size, shown before the scan loads. */
  fileSizeBytes?: number
  /** Directory tool slugs that made this scan (drives "See an example"). */
  capturedWithToolSlugs: string[]
  /** Only published samples with a fileUrl are shown anywhere. */
  published: boolean
}

export const SCAN_SAMPLES: ScanSample[] = [
  {
    slug: "shiloh-ole-south",
    title: "Shiloh Ole South",
    summary: "Gaussian splat of a site in Middle Tennessee, captured by drone.",
    captureDate: "2026",
    location: "Middle Tennessee",
    fileUrl: null, // Add after cleanup in SuperSplat and compression with SplatTransform.
    fileName: "shiloh-ole-south.sog",
    capturedWithToolSlugs: [],
    published: false,
  },
  {
    slug: "chaney-blvd",
    title: "Chaney Blvd construction site",
    summary: "Textured 3D mesh of a ground-up development, from the Nov 21, 2026 drone flight.",
    captureDate: "Nov 21, 2026",
    location: "Smyrna, TN",
    fileUrl: null, // Add after the RealityScan GLB export and the site owner's permission.
    fileName: "chaney-blvd.glb",
    capturedWithToolSlugs: ["realityscan"],
    published: false,
  },
]

/** A sample that can be shown on the site. */
export type PublishedScanSample = ScanSample & { fileUrl: string; kind: ScanKind }

function toPublished(sample: ScanSample): PublishedScanSample | null {
  if (!sample.published || !sample.fileUrl) return null
  const kind = getScanKind(sample.fileName)
  if (!kind) return null
  return { ...sample, fileUrl: sample.fileUrl, kind }
}

/** All samples that are ready to show. */
export function getPublishedSamples(): PublishedScanSample[] {
  return SCAN_SAMPLES.map(toPublished).filter((s): s is PublishedScanSample => s !== null)
}

/** One published sample by slug, or null. */
export function getPublishedSample(slug: string): PublishedScanSample | null {
  return getPublishedSamples().find((s) => s.slug === slug) ?? null
}

/** Published samples that were captured with a given directory tool. */
export function getSamplesForTool(toolSlug: string | undefined | null): PublishedScanSample[] {
  if (!toolSlug) return []
  const slug = toolSlug.toLowerCase()
  return getPublishedSamples().filter((s) => s.capturedWithToolSlugs.some((t) => t.toLowerCase() === slug))
}
