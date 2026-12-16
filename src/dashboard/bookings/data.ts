import ananyaPhoto from '../assets/people/ananya.png'
import kabirPhoto from '../assets/people/kabir.png'
import meeraPhoto from '../assets/people/meera.png'
import priyaPhoto from '../assets/people/priya.png'
import rohanPhoto from '../assets/people/rohan.png'

export type CallKind = 'Video' | 'Voice'

export type Person = {
  name: string
  photo: string
  photoBg: string
}

export type CallRequest = Person & {
  id: string
  handle: string
  history: string
  fanSince: string
  possessive: 'her' | 'his'
  kind: CallKind
  minutes: number
  price: string
  respondIn: string
  day: string
  date: number
  dateLabel: string
  time: string
  startTime: string
  conflict?: string
  quote: string
  message: string
}

export type UpcomingCall = Person & {
  id: string
  day: string
  date: number
  time: string
  startTime: string
  kind: CallKind
  minutes: number
  price: string
}

export const callIcon: Record<CallKind, string> = { Video: 'video', Voice: 'phone' }

export const firstName = (person: Person) => person.name.split(' ')[0]

export const initialRequests: CallRequest[] = [
  {
    id: 'priya',
    name: 'Priya Sharma',
    photo: priyaPhoto,
    photoBg: '#ffe8cc',
    handle: '@priya.wellness',
    history: 'First-time booking',
    fanSince: 'Aug 2026',
    possessive: 'her',
    kind: 'Video',
    minutes: 30,
    price: '₹1,500',
    respondIn: '22h',
    day: 'THU',
    date: 8,
    dateLabel: 'Thu, Oct 8',
    time: '4:00 – 4:30 PM',
    startTime: '4:00 PM',
    conflict: '1 other request for this time',
    quote: '"Excited to chat about my wellness routine — first time booking!"',
    message:
      '“Excited to chat about my wellness routine — first time booking! I’d love tips on building a morning habit.”',
  },
  {
    id: 'rohan',
    name: 'Rohan Mehta',
    photo: rohanPhoto,
    photoBg: '#c6ede5',
    handle: '@rohan.lifts',
    history: 'Booked 2 calls before',
    fanSince: 'Mar 2026',
    possessive: 'his',
    kind: 'Voice',
    minutes: 15,
    price: '₹800',
    respondIn: '40h',
    day: 'FRI',
    date: 9,
    dateLabel: 'Fri, Oct 9',
    time: '11:00 – 11:15 AM',
    startTime: '11:00 AM',
    quote: '"Quick fitness Q&A, following up on your last reel."',
    message: '“Quick fitness Q&A, following up on your last reel.”',
  },
]

export const initialUpcoming: UpcomingCall[] = [
  {
    id: 'kabir',
    name: 'Kabir Singh',
    photo: kabirPhoto,
    photoBg: '#e1d7fd',
    day: 'TODAY',
    date: 5,
    time: '4:00 – 4:30 PM',
    startTime: '4:00 PM',
    kind: 'Video',
    minutes: 30,
    price: '₹1,500',
  },
  {
    id: 'ananya',
    name: 'Ananya Rao',
    photo: ananyaPhoto,
    photoBg: '#c6ede5',
    day: 'WED',
    date: 7,
    time: '6:00 – 6:15 PM',
    startTime: '6:00 PM',
    kind: 'Voice',
    minutes: 15,
    price: '₹800',
  },
  {
    id: 'meera',
    name: 'Meera Iyer',
    photo: meeraPhoto,
    photoBg: '#e7defd',
    day: 'SAT',
    date: 10,
    time: '12:00 – 12:30 PM',
    startTime: '12:00 PM',
    kind: 'Video',
    minutes: 30,
    price: '₹1,500',
  },
]

export function toUpcoming(request: CallRequest): UpcomingCall {
  const { id, name, photo, photoBg, day, date, time, startTime, kind, minutes, price } = request
  return { id, name, photo, photoBg, day, date, time, startTime, kind, minutes, price }
}

export const pageStats = [
  'Total live streams',
  'Total video calls',
  'Total audio calls',
  'Total bookings',
].map((label) => ({ label, value: '1,000', delta: '+12', note: 'from last week' }))

export const declineReasons = [
  'I’m not available then',
  'Not something I offer',
  'Fully booked this week',
  'Other',
]

export const MESSAGE_LIMIT = 300
