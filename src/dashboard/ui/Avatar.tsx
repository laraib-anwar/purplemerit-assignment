type AvatarProps = {
  name: string
  size?: number
  photo?: string
  photoBg?: string
  tone?: 'light' | 'dark'
}

const textSize: Record<number, string> = {
  24: 'text-[13px] leading-[17px]',
  40: 'text-[15px] leading-5',
  52: 'text-[20px] leading-[26px]',
}

/** Round avatar: a photo when one is given, otherwise the first initial. */
export function Avatar({ name, size = 24, photo, photoBg, tone = 'light' }: AvatarProps) {
  const box = { width: size, height: size }
  if (photo) {
    return (
      <img
        src={photo}
        alt=""
        style={{ ...box, backgroundColor: photoBg }}
        className="shrink-0 rounded-full object-cover"
      />
    )
  }
  return (
    <span
      style={box}
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold ${
        textSize[size] ?? textSize[24]
      } ${tone === 'dark' ? 'bg-[#2e2d34] text-white' : 'bg-[#f5f6f9] text-[#353241]'}`}
    >
      {name.charAt(0)}
    </span>
  )
}
