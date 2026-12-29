// The Mavericks' game for their tile: the score while they play and until the next morning, otherwise
// the next one on the schedule. It comes from ESPN's feed, like Tray Young's scores. The feed is
// unofficial and can change without notice, so the tile has to look fine without a game too.

type Matchup = { home: boolean; opponent: string }

export type MavsGame = Matchup & (
  | { state: 'next'; tipoff: Date; timeKnown: boolean; network: string }
  | { state: 'live' | 'final'; status: string; mavs: number; them: number }
)

// Only the parts of the feed that are used.
type Status = { displayClock: string; period: number; type: { name: string; state: string; completed: boolean } }
type Competitor = { homeAway: string; score?: string; team: { abbreviation: string; shortDisplayName: string } }
type Broadcast = { market?: { type?: string }; media?: { shortName?: string } }
type Event = {
  id: string
  date: string
  competitions: { timeValid?: boolean; status: Status; competitors: Competitor[]; broadcasts?: Broadcast[] }[]
}

const FEED = 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba'
const HOUR = 60 * 60 * 1000

/** How long after tip-off a final score stays up: about until the next morning. */
const KEEP_FINAL = 12 * HOUR

async function events(path: string): Promise<Event[]> {
  const response = await fetch(FEED + path, { signal: AbortSignal.timeout(15_000) })
  if (!response.ok) throw new Error(`ESPN answered ${response.status}`)
  return (await response.json()).events
}

// The schedule rarely changes, so it isn't fetched again with every score.
let schedule: Event[] = []
let scheduleTime = -Infinity

async function getSchedule() {
  if (Date.now() - scheduleTime >= HOUR) {
    schedule = (await events('/teams/dal/schedule')).sort((a, b) => Date.parse(a.date) - Date.parse(b.date))
    scheduleTime = Date.now()
  }
  return schedule
}

const calledOff = (event: Event) => /POSTPONED|CANCEL/.test(event.competitions[0].status.type.name)

function sides(event: Event) {
  const { competitors } = event.competitions[0]
  const mavs = competitors.find((side) => side.team.abbreviation === 'DAL')!
  const them = competitors.find((side) => side.team.abbreviation !== 'DAL')!
  return { mavs, them, home: mavs.homeAway === 'home', opponent: them.team.shortDisplayName }
}

/** National channels, or League Pass if there are none. Local ones are left out. */
function network(event: Event) {
  const all = event.competitions[0].broadcasts ?? []
  const national = all.filter((b) => b.market?.type === 'National').map((b) => b.media?.shortName)
  if (national.length) return [...new Set(national)].join('/')
  return all.some((b) => b.media?.shortName === 'NBA League Pass') ? 'League Pass' : ''
}

function upcoming(event: Event): MavsGame {
  const { home, opponent } = sides(event)
  const timeKnown = event.competitions[0].timeValid !== false
  return { state: 'next', home, opponent, tipoff: new Date(event.date), timeKnown, network: network(event) }
}

function statusText({ displayClock, period, type }: Status) {
  if (type.completed) return 'Final'
  if (type.name === 'STATUS_HALFTIME') return 'Halftime'
  const name = period <= 4 ? `Q${period}` : period === 5 ? 'OT' : `${period - 4}OT`
  return type.name === 'STATUS_END_PERIOD' ? `End of ${name}` : `${name} ${displayClock}`
}

/** The game to show now, or null if there isn't one, such as in the summer. */
export async function getMavsGame(): Promise<MavsGame | null> {
  const now = Date.now()
  const games = (await getSchedule()).filter((event) => !calledOff(event))
  const next = games.find((event) => Date.parse(event.date) > now)
  const started = games.filter((event) => Date.parse(event.date) <= now).at(-1)

  if (started && now - Date.parse(started.date) < KEEP_FINAL) {
    // The scoreboard's days are Eastern: "20261229".
    const day = new Date(started.date).toLocaleDateString('en-CA', { timeZone: 'America/New_York' }).replaceAll('-', '')
    const event = (await events(`/scoreboard?dates=${day}`)).find(({ id }) => id === started.id)
    if (event && !calledOff(event)) {
      const { status } = event.competitions[0]
      if (status.type.state === 'pre') return upcoming(started) // tipping off late
      const { mavs, them, home, opponent } = sides(event)
      const scores = { mavs: Number(mavs.score), them: Number(them.score) }
      if (Number.isNaN(scores.mavs + scores.them)) throw new Error('ESPN left out a score')
      return { state: status.type.completed ? 'final' : 'live', status: statusText(status), home, opponent, ...scores }
    }
  }
  return next ? upcoming(next) : null
}

/** When a game is, in the visitor's time zone: "Tonight 8:00 PM", "Fri 7:30 PM" or "Jan 12 7:00 PM". */
export function gameTime(tipoff: Date, timeKnown: boolean) {
  const midnight = new Date().setHours(0, 0, 0, 0)
  const days = Math.round((new Date(tipoff).setHours(0, 0, 0, 0) - midnight) / (24 * HOUR))
  const day =
    days <= 0 ? (timeKnown && tipoff.getHours() >= 17 ? 'Tonight' : 'Today')
    : days === 1 ? 'Tomorrow'
    : tipoff.toLocaleDateString('en-US', days < 7 ? { weekday: 'short' } : { month: 'short', day: 'numeric' })
  return timeKnown ? `${day} ${tipoff.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}` : day
}
