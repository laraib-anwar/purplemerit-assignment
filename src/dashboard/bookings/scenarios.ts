/** How the next call is presented: far away, inside the join window, or already running. */
export type CallPhase = 'scheduled' | 'soon' | 'live'

/** Presentation switches that differ between the designed states of the calls screen. */
export type CallsLayout = {
  statsRow: boolean
  audienceToggle: boolean
  brandCallButton: boolean
  photos: boolean
  quotes: boolean
  conflictNote: boolean
  acceptIcon: boolean
  sideStats: boolean
  bookingLink: boolean
  /** Tighter vertical rhythm between page sections. */
  tightSections: boolean
  tightColumn: boolean
  smallPastLink: boolean
}

export type Scenario = {
  layout: CallsLayout
  phase: CallPhase
  declinedId?: string
  detailsId?: string
  declineId?: string
  menuOpen?: boolean
}

const landing: CallsLayout = {
  statsRow: true,
  audienceToggle: false,
  brandCallButton: false,
  photos: true,
  quotes: false,
  conflictNote: true,
  acceptIcon: false,
  sideStats: false,
  bookingLink: false,
  tightSections: false,
  tightColumn: false,
  smallPastLink: false,
}

const withToggle: CallsLayout = {
  ...landing,
  statsRow: false,
  audienceToggle: true,
  brandCallButton: true,
  photos: false,
  quotes: true,
  acceptIcon: true,
  tightColumn: true,
  smallPastLink: true,
}

const joinWindow: CallsLayout = {
  ...landing,
  photos: false,
  conflictNote: false,
  smallPastLink: true,
}

export const scenarios: Record<string, Scenario> = {
  list: { layout: landing, phase: 'scheduled' },
  details: {
    layout: { ...withToggle, sideStats: true, tightSections: true },
    phase: 'scheduled',
    detailsId: 'priya',
  },
  decline: {
    layout: { ...withToggle, bookingLink: true },
    phase: 'scheduled',
    declineId: 'priya',
  },
  declined: {
    layout: {
      ...landing,
      photos: false,
      quotes: true,
      acceptIcon: true,
      sideStats: true,
      tightSections: true,
      tightColumn: true,
      smallPastLink: true,
    },
    phase: 'scheduled',
    declinedId: 'priya',
  },
  menu: {
    layout: {
      ...landing,
      statsRow: false,
      photos: false,
      tightColumn: true,
      smallPastLink: true,
    },
    phase: 'scheduled',
    menuOpen: true,
  },
  'join-soon': { layout: joinWindow, phase: 'soon' },
  live: { layout: joinWindow, phase: 'live' },
}

export const defaultScenario = scenarios.list
