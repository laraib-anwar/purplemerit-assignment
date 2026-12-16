export interface AccentOption {
  id: string
  label: string
  color: string
}

export interface FontOption {
  id: string
  label: string
  family: string
  /** Line height of the "Aa" sample, which differs per typeface. */
  sampleLeading: number
}

export const ACCENTS: AccentOption[] = [
  { id: 'purple', label: 'Purple', color: '#592eff' },
  { id: 'charcoal', label: 'Charcoal', color: '#000100' },
  { id: 'orange', label: 'Orange', color: '#ff4d00' },
  { id: 'red', label: 'Red', color: '#e9281f' },
]

export const FONTS: FontOption[] = [
  { id: 'geist', label: 'Geist', family: '"Geist", sans-serif', sampleLeading: 1.34 },
  { id: 'figtree', label: 'Figtree', family: '"Figtree", sans-serif', sampleLeading: 1.2 },
  { id: 'dm-sans', label: 'DM Sans', family: '"DM Sans", sans-serif', sampleLeading: 1.3 },
  { id: 'urbanist', label: 'Urbanist', family: '"Urbanist", sans-serif', sampleLeading: 1.2 },
]
