import { useRef, useState, type PointerEvent } from 'react'
import { Icon } from '../components/Icon'
import { useElementWidth } from '../lib/useElementWidth'
import {
  DEFAULT_ZOOM_PERCENT,
  getCropGeometry,
  getRingSize,
  renderCrop,
  type Offset,
  type Size,
} from './cropImage'
import { Modal } from './Modal'

const FRAME_SIZE = 376
const SLIDER_TRACK =
  '[&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-[#e2e0e6] [&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-[#e2e0e6]'
const SLIDER_THUMB =
  '[&::-webkit-slider-thumb]:-mt-[7px] [&::-webkit-slider-thumb]:size-[18px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#d9d9d9] [&::-moz-range-thumb]:size-[18px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-[#d9d9d9]'

interface CropPhotoModalProps {
  src: string
  onSave: (photo: string) => void
  onCancel: () => void
}

export function CropPhotoModal({ src, onSave, onCancel }: CropPhotoModalProps) {
  const imageRef = useRef<HTMLImageElement>(null)
  const dragOrigin = useRef<{ pointer: Offset; pan: Offset } | null>(null)
  const [frameRef, frame] = useElementWidth<HTMLDivElement>(FRAME_SIZE)

  const [natural, setNatural] = useState<Size | null>(null)
  const [zoom, setZoom] = useState(DEFAULT_ZOOM_PERCENT)
  const [pan, setPan] = useState<Offset>({ x: 0, y: 0 })

  const geometry = natural ? getCropGeometry(natural, frame, zoom, pan) : null

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    dragOrigin.current = { pointer: { x: event.clientX, y: event.clientY }, pan }
  }

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const origin = dragOrigin.current
    if (!origin) return
    setPan({
      x: origin.pan.x + event.clientX - origin.pointer.x,
      y: origin.pan.y + event.clientY - origin.pointer.y,
    })
  }

  const handlePointerUp = () => {
    dragOrigin.current = null
    if (!geometry) return
    setPan({
      x: geometry.position.x - (frame - geometry.image.width) / 2,
      y: geometry.position.y - (frame - geometry.image.height) / 2,
    })
  }

  const handleSave = () => {
    if (imageRef.current && geometry) onSave(renderCrop(imageRef.current, frame, geometry))
  }

  return (
    <Modal
      title="Crop your photo"
      description="For best results, use a PNG or JPG image at least 300 × 300px."
      confirmLabel="Save Photo"
      onConfirm={handleSave}
      onCancel={onCancel}
    >
      <div
        ref={frameRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-square w-full cursor-grab touch-none overflow-hidden rounded-xl bg-[#f1f0ec] select-none active:cursor-grabbing"
      >
        <img
          ref={imageRef}
          src={src}
          alt="Photo being cropped"
          draggable={false}
          onLoad={(event) =>
            setNatural({ width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight })
          }
          className="absolute max-w-none"
          style={
            geometry
              ? {
                  width: geometry.image.width,
                  height: geometry.image.height,
                  left: geometry.position.x,
                  top: geometry.position.y,
                }
              : { visibility: 'hidden' }
          }
        />
        <div className="pointer-events-none absolute inset-0 bg-black/30" />
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-1/2 rounded-full border-2 border-white"
          style={{ width: getRingSize(frame), height: getRingSize(frame) }}
        />
      </div>

      <div className="flex h-5 w-full items-center gap-[14px] text-[#353241]">
        <Icon name="image" className="size-4" />
        <input
          type="range"
          min={0}
          max={100}
          value={zoom}
          aria-label="Zoom"
          onChange={(event) => setZoom(Number(event.target.value))}
          className={`-my-[10px] h-10 min-w-0 flex-1 cursor-pointer appearance-none bg-transparent ${SLIDER_TRACK} ${SLIDER_THUMB}`}
        />
        <Icon name="image" className="size-5" />
      </div>
    </Modal>
  )
}
