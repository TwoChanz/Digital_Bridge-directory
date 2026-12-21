"use client"

/**
 * The 3D part of the Scan Viewer.
 *
 * Browser-only: three.js, Spark and WebXR need `window`, WebGL and workers.
 * Do not import this file directly from a page. Use <ScanViewer>, which loads
 * it with next/dynamic and `ssr: false`.
 *
 * - Gaussian splats (.ply .spz .splat .ksplat .sog) render with Spark.
 * - Meshes (.glb, also Meshopt-compressed) render with GLTFLoader.
 * - A local file is read in the browser only. It is never uploaded.
 */

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/addons/controls/OrbitControls.js"
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js"
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js"
import { SparkRenderer, SparkXr, SplatMesh } from "@sparkjsdev/spark"

import { getScanKind, formatBytes, type ScanKind } from "@/lib/scan-viewer"

export type ScanSource =
  | { type: "file"; file: File }
  | { type: "url"; url: string; fileName: string; sizeBytes?: number }

export type ScanLoadInfo = {
  kind: ScanKind
  /** Splat count for splats, triangle count for meshes. */
  elementCount: number
}

export type ScanCanvasProps = {
  source: ScanSource
  onLoaded?: (info: ScanLoadInfo) => void
  onError?: (message: string) => void
  className?: string
}

type Status =
  | { state: "loading"; detail: string }
  | { state: "ready" }
  | { state: "error"; message: string }

const BACKGROUND = new THREE.Color("#0f172a") // Tailwind slate-900

function sourceFileName(source: ScanSource): string {
  return source.type === "file" ? source.file.name : source.fileName
}

/** Total triangle count of all meshes under an object. */
function countTriangles(root: THREE.Object3D): number {
  let triangles = 0
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh
    if (!mesh.isMesh || !mesh.geometry) return
    const geometry = mesh.geometry as THREE.BufferGeometry
    const count = geometry.index ? geometry.index.count : geometry.attributes.position?.count ?? 0
    triangles += Math.floor(count / 3)
  })
  return triangles
}

/** Free GPU memory used by meshes and materials under an object. */
function disposeObject(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh
    if (mesh.geometry) mesh.geometry.dispose()
    const materials = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : []
    for (const material of materials) {
      for (const value of Object.values(material)) {
        if (value instanceof THREE.Texture) value.dispose()
      }
      material.dispose()
    }
  })
}

export default function ScanCanvas({ source, onLoaded, onError, className }: ScanCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const vrButtonRef = useRef<HTMLButtonElement>(null)
  const flipRef = useRef<(() => void) | null>(null)
  const resetViewRef = useRef<(() => void) | null>(null)

  const [status, setStatus] = useState<Status>({ state: "loading", detail: "Preparing viewer" })
  const [kind, setKind] = useState<ScanKind | null>(null)

  // Keep the latest callbacks without re-running the scene effect.
  const onLoadedRef = useRef(onLoaded)
  const onErrorRef = useRef(onError)
  onLoadedRef.current = onLoaded
  onErrorRef.current = onError

  useEffect(() => {
    const container = containerRef.current
    const vrButton = vrButtonRef.current
    if (!container || !vrButton) return

    let disposed = false
    const fileName = sourceFileName(source)
    const scanKind = getScanKind(fileName)
    setKind(scanKind)

    const fail = (message: string) => {
      if (disposed) return
      setStatus({ state: "error", message })
      onErrorRef.current?.(message)
    }

    if (!scanKind) {
      fail(`This file type is not supported: ${fileName}`)
      return
    }

    // --- Renderer, scene, camera -------------------------------------------
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false })
    } catch {
      fail("This browser cannot start WebGL, so it cannot show 3D scans.")
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(container.clientWidth, container.clientHeight)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.style.display = "block"
    renderer.domElement.style.width = "100%"
    renderer.domElement.style.height = "100%"
    renderer.domElement.style.touchAction = "none"
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = BACKGROUND

    const spark = new SparkRenderer({ renderer })
    scene.add(spark)

    // The camera sits in a "local frame". In VR the headset moves the camera
    // inside this frame, and the thumbsticks move the frame through the scan.
    const localFrame = new THREE.Group()
    scene.add(localFrame)
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.05, 5000)
    localFrame.add(camera)

    // The scan sits in a root group, moved so its ground is at y = 0 and its
    // center is at x = 0, z = 0. 1 unit = 1 meter when the source is in meters.
    const modelRoot = new THREE.Group()
    scene.add(modelRoot)

    scene.add(new THREE.HemisphereLight(0xffffff, 0x445566, 1.6))
    const sun = new THREE.DirectionalLight(0xffffff, 1.4)
    sun.position.set(30, 60, 20)
    scene.add(sun)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.screenSpacePanning = true

    // --- Fit and reset -------------------------------------------------------
    let modelSize = new THREE.Vector3(10, 10, 10)
    let content: THREE.Object3D | null = null

    const getContentBox = (): THREE.Box3 => {
      if (!content) return new THREE.Box3(new THREE.Vector3(-5, 0, -5), new THREE.Vector3(5, 10, 5))
      if (content instanceof SplatMesh) {
        content.updateMatrixWorld(true)
        const box = content.getBoundingBox(true).clone()
        return box.applyMatrix4(content.matrixWorld)
      }
      return new THREE.Box3().setFromObject(content)
    }

    const placeOnGround = () => {
      modelRoot.position.set(0, 0, 0)
      modelRoot.updateMatrixWorld(true)
      const box = getContentBox()
      if (box.isEmpty()) return
      const center = box.getCenter(new THREE.Vector3())
      modelRoot.position.set(-center.x, -box.min.y, -center.z)
      modelRoot.updateMatrixWorld(true)
      modelSize = box.getSize(new THREE.Vector3())
    }

    const resetView = () => {
      localFrame.position.set(0, 0, 0)
      localFrame.rotation.set(0, 0, 0)
      const radius = Math.max(modelSize.x, modelSize.y, modelSize.z, 1)
      const target = new THREE.Vector3(0, modelSize.y / 2, 0)
      camera.near = Math.max(radius / 2000, 0.01)
      camera.far = radius * 50
      camera.updateProjectionMatrix()
      camera.position.set(radius * 0.9, radius * 0.7, radius * 0.9)
      controls.target.copy(target)
      controls.update()
    }
    resetViewRef.current = resetView

    flipRef.current = () => {
      if (!content) return
      content.rotateX(Math.PI)
      placeOnGround()
      resetView()
    }

    // --- VR ----------------------------------------------------------------
    // SparkXr shows our button only when the browser supports immersive VR.
    const xr = new SparkXr({
      renderer,
      element: vrButton,
      mode: "vr",
      referenceSpaceType: "local-floor",
      // Spark's default controls: left stick moves, left trigger and grip move
      // up and down, right stick turns left and right (yaw only).
      controllers: {},
      onEnterXr: () => {
        // Stand just outside the scan, on the floor, at true size.
        const reach = Math.max(modelSize.x, modelSize.z) / 2
        localFrame.position.set(0, 0, reach + 1.5)
        localFrame.rotation.set(0, 0, 0)
        controls.enabled = false
      },
      onExitXr: () => {
        controls.enabled = true
        resetView()
      },
    })

    // --- Render loop and resize ---------------------------------------------
    renderer.setAnimationLoop(() => {
      if (renderer.xr.isPresenting) {
        xr.updateControllers(camera)
      } else {
        controls.update()
      }
      renderer.render(scene, camera)
    })

    const resizeObserver = new ResizeObserver(() => {
      const width = container.clientWidth
      const height = container.clientHeight
      if (!width || !height || renderer.xr.isPresenting) return
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    })
    resizeObserver.observe(container)

    // --- Load the scan -------------------------------------------------------
    const finishLoad = (object: THREE.Object3D, elementCount: number) => {
      if (disposed) return
      content = object
      modelRoot.add(object)
      placeOnGround()
      resetView()
      setStatus({ state: "ready" })
      onLoadedRef.current?.({ kind: scanKind, elementCount })
    }

    const loadSplat = async () => {
      setStatus({ state: "loading", detail: "Decoding splats" })
      const options =
        source.type === "file"
          ? { fileBytes: await source.file.arrayBuffer(), fileName }
          : { url: source.url, fileName }
      if (disposed) return
      const splat = new SplatMesh({
        ...options,
        onProgress: (event: ProgressEvent) => {
          if (disposed || !event.lengthComputable) return
          setStatus({
            state: "loading",
            detail: `Downloading ${formatBytes(event.loaded)} of ${formatBytes(event.total)}`,
          })
        },
      })
      // Most splat files from training tools are upside down in three.js
      // (camera Y axis points down). Turn them over by default.
      splat.rotateX(Math.PI)
      await splat.initialized
      if (disposed) {
        splat.dispose()
        return
      }
      const count = (splat as unknown as { packedSplats?: { numSplats?: number } }).packedSplats?.numSplats ?? 0
      finishLoad(splat, count)
    }

    const loadMesh = async () => {
      setStatus({ state: "loading", detail: "Decoding mesh" })
      const loader = new GLTFLoader()
      loader.setMeshoptDecoder(MeshoptDecoder)
      const gltf =
        source.type === "file"
          ? await loader.parseAsync(await source.file.arrayBuffer(), "")
          : await loader.loadAsync(source.url, (event) => {
              if (disposed || !event.lengthComputable) return
              setStatus({
                state: "loading",
                detail: `Downloading ${formatBytes(event.loaded)} of ${formatBytes(event.total)}`,
              })
            })
      if (disposed) {
        disposeObject(gltf.scene)
        return
      }
      finishLoad(gltf.scene, countTriangles(gltf.scene))
    }

    ;(scanKind === "splat" ? loadSplat() : loadMesh()).catch((error: unknown) => {
      const reason = error instanceof Error ? error.message : String(error)
      const hint =
        scanKind === "mesh" && /draco/i.test(reason)
          ? " Draco compression is not supported here. Export the GLB with Meshopt or without compression."
          : ""
      fail(`The viewer could not open ${fileName}. ${reason}${hint}`)
    })

    // --- Clean up ------------------------------------------------------------
    return () => {
      disposed = true
      flipRef.current = null
      resetViewRef.current = null
      resizeObserver.disconnect()
      renderer.setAnimationLoop(null)
      renderer.xr.getSession()?.end().catch(() => undefined)
      controls.dispose()
      if (content instanceof SplatMesh) content.dispose()
      else if (content) disposeObject(content)
      spark.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [source])

  return (
    <div className={`relative overflow-hidden rounded-xl bg-slate-900 ${className ?? "h-[70vh] min-h-[420px]"}`}>
      <div ref={containerRef} className="absolute inset-0" aria-label="3D scan view" role="img" />

      {status.state === "loading" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-200 pointer-events-none">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-500 border-t-white" />
          <p className="text-sm">{status.detail}</p>
        </div>
      )}

      {status.state === "error" && (
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <p className="max-w-md rounded-lg bg-red-950/80 p-4 text-center text-sm text-red-100">{status.message}</p>
        </div>
      )}

      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center gap-2">
        {/* SparkXr shows this button only when the browser supports VR. */}
        <button
          ref={vrButtonRef}
          type="button"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          style={{ display: "none" }}
        >
          Enter VR
        </button>
        {status.state === "ready" && (
          <>
            <button
              type="button"
              onClick={() => resetViewRef.current?.()}
              className="rounded-md bg-white/10 px-3 py-2 text-sm text-white backdrop-blur hover:bg-white/20"
            >
              Reset view
            </button>
            {kind === "splat" && (
              <button
                type="button"
                onClick={() => flipRef.current?.()}
                className="rounded-md bg-white/10 px-3 py-2 text-sm text-white backdrop-blur hover:bg-white/20"
              >
                Flip upside down
              </button>
            )}
            <span className="ml-auto hidden text-xs text-slate-300 sm:inline">
              Drag to orbit. Right-drag to pan. Scroll to zoom.
            </span>
          </>
        )}
      </div>
    </div>
  )
}
