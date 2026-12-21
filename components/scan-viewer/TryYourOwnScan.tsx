"use client"

/**
 * "Try your own scan": a visitor drops a splat or GLB file, or picks one,
 * and views it in the browser or in VR. The file is read locally and is
 * never uploaded, so the scan stays private and storage costs nothing.
 */

import { useCallback, useMemo, useRef, useState, type DragEvent } from "react"
import { AlertTriangle, FileUp, ShieldCheck, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { logEvent } from "@/lib/analytics"
import {
  ACCEPTED_FILE_TYPES,
  SPLAT_EXTENSIONS,
  MESH_EXTENSIONS,
  formatBytes,
  getScanKind,
  isLargeScanFile,
} from "@/lib/scan-viewer"
import ScanViewer, { type ScanLoadInfo, type ScanSource } from "./ScanViewer"

type Selection = { file: File; confirmed: boolean }

const FORMAT_LIST = [...SPLAT_EXTENSIONS, ...MESH_EXTENSIONS].map((ext) => `.${ext}`).join(", ")

/** Coarse size bucket for analytics. File names are never sent. */
function sizeBucket(bytes: number): string {
  const mb = bytes / (1024 * 1024)
  if (mb < 50) return "<50MB"
  if (mb < 150) return "50-150MB"
  if (mb < 300) return "150-300MB"
  return ">300MB"
}

export default function TryYourOwnScan() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [selection, setSelection] = useState<Selection | null>(null)
  const [rejected, setRejected] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)
  const [info, setInfo] = useState<ScanLoadInfo | null>(null)

  const chooseFile = useCallback((file: File | undefined) => {
    if (!file) return
    setInfo(null)
    if (!getScanKind(file.name)) {
      setSelection(null)
      setRejected(`"${file.name}" is not a supported file. Use ${FORMAT_LIST}.`)
      return
    }
    setRejected(null)
    setSelection({ file, confirmed: !isLargeScanFile(file.size) })
  }, [])

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setDragging(false)
    chooseFile(event.dataTransfer.files?.[0])
  }

  const clear = () => {
    setSelection(null)
    setInfo(null)
    setRejected(null)
    if (inputRef.current) inputRef.current.value = ""
  }

  // Keep the same object while the file stays the same, so the 3D scene
  // does not reload on every render.
  const source = useMemo<ScanSource | null>(
    () => (selection?.confirmed ? { type: "file", file: selection.file } : null),
    [selection],
  )

  const onLoaded = useCallback(
    (loaded: ScanLoadInfo) => {
      setInfo(loaded)
      if (selection) {
        logEvent("Scan Viewer File Opened", { kind: loaded.kind, size: sizeBucket(selection.file.size) })
      }
    },
    [selection],
  )

  return (
    <div className="space-y-4">
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_FILE_TYPES}
        className="hidden"
        onChange={(event) => chooseFile(event.target.files?.[0])}
      />

      {!selection && (
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault()
              inputRef.current?.click()
            }
          }}
          onDragOver={(event) => {
            event.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-10 text-center transition-colors ${
            dragging
              ? "border-blue-500 bg-blue-50 dark:bg-blue-950/40"
              : "border-gray-300 bg-white hover:border-blue-400 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-blue-500"
          }`}
        >
          <FileUp className="h-10 w-10 text-blue-600 dark:text-blue-400" />
          <div>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">Drop a scan file here</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">or click to pick a file ({FORMAT_LIST})</p>
          </div>
          <p className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
            <ShieldCheck className="h-4 w-4 text-green-600" />
            Your file stays on your device. It is not uploaded.
          </p>
        </div>
      )}

      {rejected && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">{rejected}</p>
      )}

      {selection && (
        <div className="flex flex-wrap items-center gap-3 rounded-lg border bg-white p-3 text-sm dark:border-gray-700 dark:bg-gray-900">
          <span className="font-medium text-gray-900 dark:text-white">{selection.file.name}</span>
          <span className="text-gray-600 dark:text-gray-400">{formatBytes(selection.file.size)}</span>
          {info && (
            <span className="text-gray-600 dark:text-gray-400">
              {info.elementCount.toLocaleString()} {info.kind === "splat" ? "splats" : "triangles"}
            </span>
          )}
          <Button variant="outline" size="sm" className="ml-auto" onClick={clear}>
            <X className="mr-1 h-4 w-4" />
            Open another file
          </Button>
        </div>
      )}

      {selection && !selection.confirmed && (
        <div className="flex flex-col gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200 sm:flex-row sm:items-center">
          <AlertTriangle className="h-5 w-5 shrink-0" />
          <p className="flex-1">
            This file is {formatBytes(selection.file.size)}. Files above 300 MB can stop a phone or headset browser.
            A computer browser usually can open it.
          </p>
          <Button size="sm" onClick={() => setSelection({ ...selection, confirmed: true })}>
            Open anyway
          </Button>
        </div>
      )}

      {source && <ScanViewer source={source} onLoaded={onLoaded} />}
    </div>
  )
}
