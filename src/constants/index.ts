export const COUPLE = {
  bride: {
    name: 'Deepasri',
    tamilName: 'தீபஸ்ரீ',
    qualification: 'B.Com.',
    parents: {
      father: 'Shri. Surendrakumar',
      mother: 'Smt. Chitra',
    },
  },
  groom: {
    name: 'Hariharan',
    tamilName: 'ஹரிஹரன்',
    qualification: 'B.Com., M.B.A.',
    parents: {
      father: 'Shri. Adhikesavan',
      mother: 'Smt. Uma Kalaichelvi',
    },
  },
} as const

export const EVENT = {
  title: 'Engagement Ceremony',
  tamilTitle: 'நிச்சயதார்த்த விழா',
  date: '2026-08-31T17:00:00',
  displayDate: 'August 31, 2026',
  day: 'Monday',
  time: '5:00 PM onwards',
  venue: {
    name: 'SPS Mahal',
    city: 'Kelambakkam, Chennai',
    fullAddress: 'SPS Mahal, Marriage Hall & Kalyana Mandapam in OMR Road, Kelambakkam, Chennai, Tamil Nadu',
    mapUrl: 'https://share.google/qIfqnGdkAZ5bx8Vwv',
  },
  hosts: 'Adhi Construction & Sree Enterprises families',
} as const

export const TIMELINE = [
  {
    id: 1,
    chapter: 'First Meeting',
    date: 'June 2023',
    story: 'Two souls crossed paths at a Carnatic music concert. One glance, and the universe knew — this was the beginning of something divine.',
  },
  {
    id: 2,
    chapter: 'Blossoming Friendship',
    date: 'September 2023',
    story: 'Long conversations over filter coffee, temple visits at dawn, and shared laughter that echoed through the corridors of time.',
  },
  {
    id: 3,
    chapter: 'The Proposal',
    date: 'January 2024',
    story: 'Under the golden gopuram at Madurai Meenakshi Temple, with jasmine in the air and temple bells as witness, Hariharan asked the eternal question.',
  },
  {
    id: 4,
    chapter: 'Family Blessings',
    date: 'March 2024',
    story: "Two families united like the Kaveri and the Palar. Elders' blessings fell like holy water, sealing this divine union with love.",
  },
  {
    id: 5,
    chapter: 'The Engagement',
    date: 'August 31, 2026',
    story: 'And now, we invite you to witness the sacred thread that binds two hearts, two families, and two destinies into one eternal story.',
  },
] as const

export const BLESSINGS = [
  {
    type: "Bride's Family",
    names: ['Shri. Surendrakumar', 'Smt. Chitra'],
    message: 'With overflowing hearts and tearful eyes of joy, we present our beloved daughter to this sacred union.',
  },
  {
    type: "Groom's Family",
    names: ['Shri. Adhikesavan', 'Smt. Uma Kalaichelvi'],
    message: 'As our son steps into this blessed chapter, we offer our heartfelt prayers and eternal blessings.',
  },
  {
    type: 'Hosted With Love By',
    names: ['Adhi Construction', 'Sree Enterprises', 'Our beloved friends & relatives'],
    message: 'We are eternally grateful to all who stood by us, guiding this divine journey with love and grace.',
  },
] as const
