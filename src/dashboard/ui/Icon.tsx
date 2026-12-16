const sources = import.meta.glob<string>('../assets/icons/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
})

const urls: Record<string, string> = {}
for (const [path, url] of Object.entries(sources)) {
  urls[path.slice(path.lastIndexOf('/') + 1, -4)] = url
}

type IconProps = {
  name: string
  size?: number
  className?: string
}

/** Single-colour icon painted with `currentColor` through an SVG mask. */
export function Icon({ name, size = 16, className = '' }: IconProps) {
  const mask = `url("${urls[name]}") center / contain no-repeat`
  return (
    <span
      aria-hidden
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{ width: size, height: size, mask, WebkitMask: mask }}
    />
  )
}
