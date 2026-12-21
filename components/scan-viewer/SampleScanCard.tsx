import Link from "next/link"
import { Box, Sparkles } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import type { PublishedScanSample } from "@/lib/scan-samples"
import { formatBytes } from "@/lib/scan-viewer"

/** Card that links to one Six1Five sample scan. */
export default function SampleScanCard({ sample }: { sample: PublishedScanSample }) {
  const Icon = sample.kind === "splat" ? Sparkles : Box
  return (
    <Link href={`/scan-viewer/${sample.slug}`} className="block h-full">
      <Card className="h-full transition-shadow hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
        <CardHeader>
          <div className="mb-2 flex items-center gap-2">
            <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <Badge variant="secondary" className="dark:bg-gray-700 dark:text-gray-300">
              {sample.kind === "splat" ? "Gaussian splat" : "3D mesh"}
            </Badge>
          </div>
          <CardTitle className="dark:text-white">{sample.title}</CardTitle>
          <CardDescription className="dark:text-gray-400">{sample.summary}</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-gray-600 dark:text-gray-400">
          <p>
            {sample.location} · {sample.captureDate}
            {sample.fileSizeBytes ? ` · ${formatBytes(sample.fileSizeBytes)}` : ""}
          </p>
          <p className="mt-2 text-xs">Captured by Six1Five Studio</p>
        </CardContent>
      </Card>
    </Link>
  )
}
