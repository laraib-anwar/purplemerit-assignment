export interface Size {
  width: number
  height: number
}

export interface Offset {
  x: number
  y: number
}

export interface CropGeometry {
  /** Rendered image size inside the crop frame. */
  image: Size
  /** Image position relative to the frame's top-left corner. */
  position: Offset
  /** Diameter of the circular crop ring. */
  ring: number
  /** Rendered pixels per source pixel. */
  scale: number
}

/** The ring spans 280px of the 376px frame. */
const RING_RATIO = 280 / 376
const MIN_ZOOM = 0.75
const OUTPUT_SIZE = 340

export const DEFAULT_ZOOM_PERCENT = 25

export const getRingSize = (frame: number): number => frame * RING_RATIO

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('Image could not be decoded'))
    image.src = src
  })
}

/**
 * Lays the image out so it always covers the crop ring. At the default zoom it
 * exactly covers the square frame; `pan` is clamped so the ring never shows a gap.
 */
export function getCropGeometry(natural: Size, frame: number, zoomPercent: number, pan: Offset): CropGeometry {
  const ring = getRingSize(frame)
  const coverScale = frame / Math.min(natural.width, natural.height)
  const scale = coverScale * (MIN_ZOOM + zoomPercent / 100)
  const image = { width: natural.width * scale, height: natural.height * scale }

  const maxX = Math.max(0, (image.width - ring) / 2)
  const maxY = Math.max(0, (image.height - ring) / 2)
  const x = Math.max(-maxX, Math.min(maxX, pan.x))
  const y = Math.max(-maxY, Math.min(maxY, pan.y))

  return {
    image,
    ring,
    scale,
    position: { x: (frame - image.width) / 2 + x, y: (frame - image.height) / 2 + y },
  }
}

/** Renders the area under the crop ring to a square JPEG data URL. */
export function renderCrop(image: HTMLImageElement, frame: number, geometry: CropGeometry): string {
  const canvas = document.createElement('canvas')
  canvas.width = OUTPUT_SIZE
  canvas.height = OUTPUT_SIZE
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Canvas is not supported')

  const ringInset = (frame - geometry.ring) / 2
  const sourceX = (ringInset - geometry.position.x) / geometry.scale
  const sourceY = (ringInset - geometry.position.y) / geometry.scale
  const sourceSize = geometry.ring / geometry.scale

  context.drawImage(image, sourceX, sourceY, sourceSize, sourceSize, 0, 0, OUTPUT_SIZE, OUTPUT_SIZE)
  return canvas.toDataURL('image/jpeg', 0.9)
}
