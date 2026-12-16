import { Icon } from '../components/Icon'
import { Modal } from './Modal'

interface UploadFailedModalProps {
  onRetry: () => void
  onCancel: () => void
}

export function UploadFailedModal({ onRetry, onCancel }: UploadFailedModalProps) {
  return (
    <Modal
      title="Upload failed"
      description="Check your connection and try again."
      confirmLabel="Try Again"
      onConfirm={onRetry}
      onCancel={onCancel}
    >
      <div className="flex aspect-square w-full flex-col items-center gap-[14px] rounded-xl bg-[#f1f0ec] pt-[37.2%]">
        <div className="flex size-14 items-center justify-center rounded-full bg-white text-[#353241]">
          <Icon name="warning" className="size-7" />
        </div>
        <p className="text-[14px] leading-[17px] font-medium text-[#353241]">Upload failed</p>
      </div>
    </Modal>
  )
}
