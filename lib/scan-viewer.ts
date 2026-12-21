/**
 * Shared helpers for the Scan Viewer (/scan-viewer).
 *
 * Pure functions only, so they run on the server and in the browser.
 * The 3D code lives in components/scan-viewer and loads only in the browser.
 */

/** Gaussian splat formats that Spark can decode. */
export const SPLAT_EXTENSIONS = ["ply", "spz", "splat", "ksplat", "sog"] as const

/** Mesh formats that three.js GLTFLoader can decode. */
export const MESH_EXTENSIONS = ["glb"] as const

export type SplatExtension = (typeof SPLAT_EXTENSIONS)[number]
export type MeshExtension = (typeof MESH_EXTENSIONS)[number]
export type ScanExtension = SplatExtension | MeshExtension

/** "splat" files go to Spark, "mesh" files go to GLTFLoader. */
export type ScanKind = "splat" | "mesh"

/** Value for the file input `accept` attribute. */
export const ACCEPTED_FILE_TYPES = [...SPLAT_EXTENSIONS, ...MESH_EXTENSIONS].map((ext) => `.${ext}`).join(",")

/**
 * Above this size a phone or headset browser can run out of memory.
 * We still let the visitor open the file, but we show a warning first.
 */
export const LARGE_FILE_WARNING_BYTES = 300 * 1024 * 1024

/** Get the lowercase extension of a file name, without the dot. */
export function getExtension(fileName: string): string {
  const dot = fileName.lastIndexOf(".")
  return dot === -1 ? "" : fileName.slice(dot + 1).toLowerCase()
}

/** Tell if a file name has an extension that the viewer can open. */
export function isSupportedScanFile(fileName: string): boolean {
  return getScanKind(fileName) !== null
}

/** Return "splat", "mesh", or null when the viewer cannot open the file. */
export function getScanKind(fileName: string): ScanKind | null {
  const ext = getExtension(fileName)
  if ((SPLAT_EXTENSIONS as readonly string[]).includes(ext)) return "splat"
  if ((MESH_EXTENSIONS as readonly string[]).includes(ext)) return "mesh"
  return null
}

/** Format a byte count for people, for example "48.2 MB". */
export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "0 B"
  const units = ["B", "KB", "MB", "GB"]
  let value = bytes
  let unit = 0
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024
    unit += 1
  }
  return `${value.toFixed(unit === 0 ? 0 : 1)} ${units[unit]}`
}

/** Tell if a file is large enough to show the memory warning. */
export function isLargeScanFile(bytes: number): boolean {
  return bytes > LARGE_FILE_WARNING_BYTES
}
