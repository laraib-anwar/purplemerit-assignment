import { cn } from '../lib/cn'
import { HIT_AREA } from '../lib/layout'
import { Icon } from '../components/Icon'

interface AvatarUploadProps {
  photo: string | null
  invalid: boolean
  /** Smaller placeholder shown while a photo dialog is open on top. */
  compact: boolean
  onPick: () => void
}

export function AvatarUpload({ photo, invalid, compact, onPick }: AvatarUploadProps) {
  if (photo) {
    return (
      <div className="flex w-[90px] flex-col gap-[6px]">
        <div className="size-[90px]">
          <img src={photo} alt="Your profile photo" className="size-[85px] rounded-full object-cover" />
        </div>
        <button
          type="button"
          onClick={onPick}
          className={cn('text-[13px] leading-4 font-medium whitespace-nowrap text-[#5f5f69] underline', HIT_AREA.md)}
        >
          Replace Photo
        </button>
      </div>
    )
  }

  return (
    <button
      type="button"
      aria-label="Upload a profile photo"
      onClick={onPick}
      className={cn('relative', compact ? 'size-[68px]' : 'size-[90px]')}
    >
      <span
        className={cn(
          'flex items-center justify-center rounded-full bg-[#d9d9d9] text-[#808080]',
          compact ? 'size-16' : 'size-[90px]',
          invalid && 'shadow-[inset_0_0_0_2px_#e5484d]',
        )}
      >
        <Icon name="user" className={compact ? 'size-8' : 'size-[45px]'} />
      </span>
      <span className="absolute right-0 bottom-0 flex size-[22px] items-center justify-center rounded-full bg-[#353241] text-[14px] leading-none font-bold text-white">
        +
      </span>
    </button>
  )
}
