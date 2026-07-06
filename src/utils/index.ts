export function pad(n: number): string {
  return n.toString().padStart(2, '0')
}

export interface CalendarEventInput {
  title: string
  description: string
  location: string
  /** Event start, as a UTC ISO string, e.g. from an IST wall-clock time converted to UTC. */
  startUtc: string
  /** Event end, as a UTC ISO string. */
  endUtc: string
}

function toCalendarUtcStamp(iso: string): string {
  return iso.replace(/[-:]/g, '').split('.')[0] + 'Z'
}

export function googleCalendarUrl({ title, description, location, startUtc, endUtc }: CalendarEventInput): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    details: description,
    location,
    dates: `${toCalendarUtcStamp(startUtc)}/${toCalendarUtcStamp(endUtc)}`,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export function downloadIcsFile({ title, description, location, startUtc, endUtc }: CalendarEventInput, fileName: string): void {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Deepasri and Hariharan//Engagement Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@invitation`,
    `DTSTAMP:${toCalendarUtcStamp(new Date().toISOString())}`,
    `DTSTART:${toCalendarUtcStamp(startUtc)}`,
    `DTEND:${toCalendarUtcStamp(endUtc)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export interface CountdownValue {
  days: number
  hours: number
  minutes: number
  seconds: number
  isPast: boolean
}

export function getCountdown(targetDate: string): CountdownValue {
  const target = new Date(targetDate).getTime()
  const now = Date.now()
  const diff = target - now

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true }
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)

  return { days, hours, minutes, seconds, isPast: false }
}
