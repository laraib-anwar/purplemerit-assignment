export type FrameLink = {
  label: string
  path: string
  figmaFrame: string
}

export const frames: FrameLink[] = [
  { label: 'Bookings · first-time intro', path: '/bookings?state=intro', figmaFrame: 'C0 (alt)' },
  { label: 'Calls · landing (fans)', path: '/bookings?state=list', figmaFrame: 'C1' },
  { label: 'Calls · fan request details panel', path: '/bookings?state=details', figmaFrame: 'C23' },
  { label: 'Calls · decline request modal', path: '/bookings?state=decline', figmaFrame: 'C36' },
  { label: 'Calls · after decline (toast with undo)', path: '/bookings?state=declined', figmaFrame: 'C32' },
  { label: 'Calls · upcoming call more menu', path: '/bookings?state=menu', figmaFrame: 'C49' },
  { label: 'Calls · join window open', path: '/bookings?state=join-soon', figmaFrame: 'C48' },
  { label: 'Calls · call has started', path: '/bookings?state=live', figmaFrame: 'C50' },
  { label: 'Home · upcoming call notification', path: '/home?state=upcoming', figmaFrame: 'C51' },
  { label: 'Home · call started notification', path: '/home?state=live', figmaFrame: 'C51b' },
]
