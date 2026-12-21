import type { Metadata } from "next"
import { ExternalLink, Glasses, MonitorSmartphone, ShieldCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import SampleScanCard from "@/components/scan-viewer/SampleScanCard"
import ScanViewerHeader from "@/components/scan-viewer/ScanViewerHeader"
import TryYourOwnScan from "@/components/scan-viewer/TryYourOwnScan"
import { SIX1FIVE_STUDIO_URL, getPublishedSamples } from "@/lib/scan-samples"

export const metadata: Metadata = {
  title: "Scan Viewer - View Drone Scans and Gaussian Splats in 3D and VR | Digital Blueprint",
  description:
    "Open a Gaussian splat (.ply, .spz, .splat, .ksplat, .sog) or a 3D mesh (.glb) in your browser or a VR headset. Your file stays on your device.",
}

export default function ScanViewerPage() {
  const samples = getPublishedSamples()

  return (
    <div className="min-h-screen bg-background">
      <ScanViewerHeader />

      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-12 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white md:text-5xl">Scan Viewer</h1>
          <p className="mt-4 max-w-3xl text-lg text-gray-700 dark:text-gray-300">
            Open a reality capture scan and walk it in your browser or in a VR headset. Use a Gaussian splat or a GLB
            mesh from your drone, phone or laser scan workflow.
          </p>
        </div>
      </section>

      <main className="container mx-auto space-y-16 px-4 py-10">
        {/* Try your own scan */}
        <section aria-labelledby="try-your-own">
          <h2 id="try-your-own" className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
            Try your own scan
          </h2>
          <TryYourOwnScan />
        </section>

        {/* How it works */}
        <section aria-labelledby="how-it-works" className="grid gap-6 md:grid-cols-3">
          <h2 id="how-it-works" className="sr-only">
            How it works
          </h2>
          <Card className="dark:border-gray-700 dark:bg-gray-800">
            <CardHeader>
              <ShieldCheck className="h-6 w-6 text-green-600" />
              <CardTitle className="text-lg dark:text-white">Private by design</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-gray-600 dark:text-gray-400">
              Your browser reads the file. The file does not go to a server, so your client data stays with you.
            </CardContent>
          </Card>
          <Card className="dark:border-gray-700 dark:bg-gray-800">
            <CardHeader>
              <MonitorSmartphone className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              <CardTitle className="text-lg dark:text-white">Supported files</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-gray-600 dark:text-gray-400">
              Gaussian splats: .ply, .spz, .splat, .ksplat, .sog. Meshes: .glb (also with Meshopt compression). For
              phones and headsets, keep files below about 100 MB.
            </CardContent>
          </Card>
          <Card className="dark:border-gray-700 dark:bg-gray-800">
            <CardHeader>
              <Glasses className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              <CardTitle className="text-lg dark:text-white">View in VR</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-gray-600 dark:text-gray-400">
              Open this page in the headset browser (for example Meta Quest) and pick a file. Push Enter VR. Left stick
              moves, right stick turns, left trigger and grip move up and down.
            </CardContent>
          </Card>
        </section>

        {/* Sample scans */}
        <section aria-labelledby="sample-scans">
          <h2 id="sample-scans" className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">
            Sample scans
          </h2>
          {samples.length > 0 ? (
            <>
              <p className="mb-6 text-gray-600 dark:text-gray-400">Real sites captured by Six1Five Studio.</p>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {samples.map((sample) => (
                  <SampleScanCard key={sample.slug} sample={sample} />
                ))}
              </div>
            </>
          ) : (
            <p className="text-gray-600 dark:text-gray-400">
              Sample scans from Six1Five Studio are coming soon. Until then, try a file of your own above.
            </p>
          )}
        </section>

        {/* Six1Five Studio */}
        <section className="rounded-2xl bg-blue-600 p-8 text-white dark:bg-blue-800">
          <h2 className="text-2xl font-bold">Need a scan of your site?</h2>
          <p className="mt-2 max-w-2xl text-blue-100">
            Six1Five Studio flies drone reality capture for construction, AEC and real estate in Middle Tennessee.
          </p>
          <Button asChild variant="secondary" className="mt-6">
            <a href={SIX1FIVE_STUDIO_URL} target="_blank" rel="noopener noreferrer">
              Visit Six1Five Studio
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </section>
      </main>
    </div>
  )
}
