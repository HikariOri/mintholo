import localCardBackUrl from '../assets/tcg-card-back.jpg'
import { generateBuildScenePy } from './buildSceneTemplate'
import { buildSceneManifest } from './shaderMapper'
import type { BlenderCardInput } from './shaderMapper'
import { createZipBlob, textToBytes } from './zipWriter'
import type { ZipFileEntry } from './zipWriter'

export type ExportStage = 'idle' | 'fetching' | 'converting' | 'packaging' | 'done' | 'error'

async function fetchAsBytes(url: string): Promise<Uint8Array> {
  const isRemote = /^https?:\/\//i.test(url)
  if (!isRemote) {
    const res = await fetch(url)
    if (!res.ok) {
      throw new Error(`Failed to fetch ${url} (HTTP ${res.status})`)
    }
    return new Uint8Array(await res.arrayBuffer())
  }

  try {
    const res = await fetch(url, { mode: 'cors', cache: 'no-store' })
    if (!res.ok) {
      throw new Error(`Failed to fetch ${url} (HTTP ${res.status})`)
    }
    return new Uint8Array(await res.arrayBuffer())
  } catch (firstErr) {
    // Retry with a cache-busting query param in case browser or CDN edge cached
    // a non-CORS response from an earlier <img> load without an Origin header.
    const sep = url.includes('?') ? '&' : '?'
    const bustUrl = `${url}${sep}_mh_cors=1`
    const res = await fetch(bustUrl, { mode: 'cors', cache: 'no-store' })
    if (!res.ok) {
      throw firstErr instanceof Error
        ? firstErr
        : new Error(`Failed to fetch ${url} (HTTP ${res.status})`)
    }
    return new Uint8Array(await res.arrayBuffer())
  }
}

/**
 * Converts WebP (or any image URL) to PNG bytes via offscreen canvas so
 * every Blender version (3.0–4.x) loads Alpha masks & etched foils reliably.
 */
async function fetchAsPngBytes(url: string): Promise<Uint8Array> {
  const bytes = await fetchAsBytes(url)
  // If already PNG signature (89 50 4E 47), skip canvas round-trip
  if (
    bytes.length > 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47
  ) {
    return bytes
  }

  const blob = new Blob([new Uint8Array(bytes)])
  const bitmap = await createImageBitmap(blob)
  try {
    const canvas = document.createElement('canvas')
    canvas.width = bitmap.width
    canvas.height = bitmap.height
    const ctx = canvas.getContext('2d')
    if (!ctx) return bytes
    ctx.drawImage(bitmap, 0, 0)
    const pngBlob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/png'),
    )
    if (!pngBlob) return bytes
    return new Uint8Array(await pngBlob.arrayBuffer())
  } finally {
    bitmap.close()
  }
}

function buildReadmeTxt(cardId: string, cardName: string, shaderFamily: string): string {
  return `MintHolo — Blender Scene Export Package
=======================================
Card:          ${cardName} (${cardId})
Shader Family: ${shaderFamily}
Blender:       3.6 LTS / 4.0 / 4.2+ (Cycles & EEVEE)

Quick Start (Blender UI)
------------------------
1. Extract this ZIP folder anywhere on your computer.
2. Open Blender and switch to the "Scripting" workspace.
3. Click "Open" and select "build_scene.py" from this folder.
4. Click "Run Script" (Play icon).
5. Switch viewport shading to "Material Preview" or "Rendered" and press Spacebar to play the 3D tilt showcase animation.

Headless CLI Export to native .blend (Option C compatible)
----------------------------------------------------------
blender --background --factory-startup --python build_scene.py -- \\
  --manifest scene_manifest.json --out ${cardId}.blend --pack
`
}

export async function exportCardToBlenderZip(
  input: BlenderCardInput,
  onProgress?: (stage: ExportStage) => void,
): Promise<void> {
  try {
    onProgress?.('fetching')
    const { manifest, sharedTextures } = buildSceneManifest(input)
    const entries: ZipFileEntry[] = []

    // Fetch front, local card back, optional mask/foil, and shared textures in parallel
    const [frontBytes, backBytes, maskBytes, foilBytes, sharedBytesList] = await Promise.all([
      fetchAsPngBytes(input.frontUrl),
      fetchAsBytes(localCardBackUrl),
      input.maskUrl ? fetchAsPngBytes(input.maskUrl).catch(() => null) : Promise.resolve(null),
      input.foilUrl ? fetchAsPngBytes(input.foilUrl).catch(() => null) : Promise.resolve(null),
      Promise.all(
        sharedTextures.map(async (st) => ({
          filename: st.filename,
          data: await fetchAsPngBytes(st.url),
        })),
      ),
    ])

    onProgress?.('converting')
    if (!maskBytes) manifest.textures.mask = null
    if (!foilBytes) manifest.textures.foil = null

    entries.push({ path: 'textures/front.png', data: frontBytes })
    entries.push({ path: 'textures/back.jpg', data: backBytes })
    if (maskBytes) entries.push({ path: 'textures/mask.png', data: maskBytes })
    if (foilBytes) entries.push({ path: 'textures/foil.png', data: foilBytes })
    for (const st of sharedBytesList) {
      entries.push({ path: `textures/${st.filename}`, data: st.data })
    }

    onProgress?.('packaging')
    entries.push({
      path: 'scene_manifest.json',
      data: textToBytes(JSON.stringify(manifest, null, 2)),
    })
    entries.push({
      path: 'build_scene.py',
      data: textToBytes(generateBuildScenePy()),
    })
    entries.push({
      path: 'README.txt',
      data: textToBytes(
        buildReadmeTxt(input.id, input.name, manifest.card.shaderFamily),
      ),
    })

    const zipBlob = createZipBlob(entries)
    const safeName = `${input.id}-${input.name}`
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
    const url = URL.createObjectURL(zipBlob)
    const a = document.createElement('a')
    a.href = url
    a.download = `mintholo-${safeName}-blender.zip`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.setTimeout(() => URL.revokeObjectURL(url), 4000)

    onProgress?.('done')
  } catch (err) {
    onProgress?.('error')
    throw err
  }
}
