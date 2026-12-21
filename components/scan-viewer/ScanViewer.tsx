"use client"

/**
 * Client-only wrapper for the 3D scan canvas.
 *
 * three.js, Spark and WebXR need the browser, so the canvas loads with
 * next/dynamic and server rendering off. Pages and other components import
 * this file, never ScanCanvas directly.
 */

import dynamic from "next/dynamic"

import type { ScanCanvasProps } from "./ScanCanvas"

const ScanCanvas = dynamic(() => import("./ScanCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[70vh] min-h-[420px] items-center justify-center rounded-xl bg-slate-900 text-sm text-slate-300">
      Loading the 3D viewer
    </div>
  ),
})

export type { ScanSource, ScanLoadInfo } from "./ScanCanvas"

export default function ScanViewer(props: ScanCanvasProps) {
  return <ScanCanvas {...props} />
}
