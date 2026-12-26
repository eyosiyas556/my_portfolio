export interface ContributionDay {
  date: string;
  level: 0 | 1 | 2 | 3 | 4;
  count: number;
  formattedDate: string;
}

export interface MonthLabel {
  colIndex: number;
  label: string;
}

export interface GitHubContributionsData {
  username: string;
  profileUrl: string;
  totalContributions: number;
  currentStreak: number;
  longestStreak: number;
  activeDays: number;
  weeks: ContributionDay[][];
  monthLabels: MonthLabel[];
  defaultDay: ContributionDay | null;
  isFallback?: boolean;
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Extracts the GitHub username from a profile URL such as https://github.com/username. */
export function extractGitHubUsername(githubUrl?: string | null): string | null {
  if (!githubUrl) return null;
  const match = githubUrl.match(/github\.com\/([^/?#]+)/i);
  return match ? match[1] : null;
}

function getAttr(tag: string, name: string): string | null {
  const match = tag.match(new RegExp(`${name}="([^"]+)"`, 'i'));
  return match ? match[1] : null;
}

function formatIsoDate(isoDate: string): string {
  const dt = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(dt.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(dt);
}

function computeStreaks(days: ContributionDay[]) {
  let activeDays = 0;
  let longestStreak = 0;
  let run = 0;

  for (const day of days) {
    if (day.count > 0) {
      activeDays += 1;
      run += 1;
      if (run > longestStreak) longestStreak = run;
    } else {
      run = 0;
    }
  }

  let currentStreak = 0;
  if (days.length > 0) {
    let idx = days.length - 1;
    // Allow today to have 0 commits so far without breaking an ongoing streak from yesterday
    if (days[idx].count === 0 && idx > 0) {
      idx -= 1;
    }
    while (idx >= 0 && days[idx].count > 0) {
      currentStreak += 1;
      idx -= 1;
    }
  }

  return { activeDays, longestStreak, currentStreak };
}

function buildMonthLabels(weeks: ContributionDay[][]): MonthLabel[] {
  const labels: MonthLabel[] = [];
  let lastMonth = -1;

  weeks.forEach((week, colIndex) => {
    const firstValid = week.find((d) => Boolean(d?.date));
    if (!firstValid) return;
    const monthIdx = Number(firstValid.date.slice(5, 7)) - 1;
    if (monthIdx >= 0 && monthIdx < 12 && monthIdx !== lastMonth) {
      // Avoid cramming two month labels within 2 columns at the start edge
      if (labels.length === 0 || colIndex - labels[labels.length - 1].colIndex >= 2) {
        labels.push({ colIndex, label: MONTH_NAMES[monthIdx] });
      }
      lastMonth = monthIdx;
    }
  });

  return labels;
}

function buildFallbackData(username: string, profileUrl: string): GitHubContributionsData {
  const emptyWeek: ContributionDay[] = Array.from({ length: 7 }, () => ({
    date: '',
    level: 0,
    count: 0,
    formattedDate: 'No data available',
  }));
  return {
    username,
    profileUrl,
    totalContributions: 0,
    currentStreak: 0,
    longestStreak: 0,
    activeDays: 0,
    weeks: Array.from({ length: 53 }, () => emptyWeek),
    monthLabels: [],
    defaultDay: null,
    isFallback: true,
  };
}

/** Fetches and parses public GitHub contribution calendar data for the given profile URL. */
export async function fetchGitHubContributions(
  githubUrl?: string | null,
  bypassCache = false
): Promise<GitHubContributionsData | null> {
  const username = extractGitHubUsername(githubUrl);
  if (!username || !githubUrl) return null;

  try {
    const fetchOptions: RequestInit & { next?: { revalidate: number } } = {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: AbortSignal.timeout(5000),
      ...(bypassCache ? { cache: 'no-store' } : { next: { revalidate: 3600 } }),
    };

    const res = await fetch(`https://github.com/users/${username}/contributions`, fetchOptions);

    if (!res.ok) {
      return buildFallbackData(username, githubUrl);
    }

    const html = await res.text();

    const headingMatch = html.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
    const headingText = headingMatch ? headingMatch[1].replace(/\s+/g, ' ').trim() : '';
    const countMatch = headingText.match(/([\d,]+)\s+contribution/i);
    const totalContributions = countMatch ? Number(countMatch[1].replace(/,/g, '')) : 0;

    const tooltipMap = new Map<string, string>();
    const tooltipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/gi;
    for (const match of html.matchAll(tooltipRegex)) {
      tooltipMap.set(match[1], match[2].trim());
    }

    const columns = new Map<number, ContributionDay[]>();
    const allDays: ContributionDay[] = [];
    const tdRegex = /<td\b[^>]*data-date="[^"]+"[^>]*>/gi;

    for (const match of html.matchAll(tdRegex)) {
      const tag = match[0];
      const id = getAttr(tag, 'id');
      const date = getAttr(tag, 'data-date');
      const levelRaw = Number(getAttr(tag, 'data-level') ?? '0');
      const level = Math.min(4, Math.max(0, levelRaw)) as 0 | 1 | 2 | 3 | 4;

      if (!date) continue;

      const tooltip = (id && tooltipMap.get(id)) || '';
      const dayCountMatch = tooltip.match(/^(\d+)\s+contribution/i);
      const count = dayCountMatch ? Number(dayCountMatch[1]) : 0;
      const day: ContributionDay = {
        date,
        level,
        count,
        formattedDate: formatIsoDate(date),
      };

      const posMatch = id?.match(/(\d+)-(\d+)$/);
      const row = posMatch ? Number(posMatch[1]) : 0;
      const col = posMatch ? Number(posMatch[2]) : 0;

      if (!columns.has(col)) columns.set(col, []);
      columns.get(col)![row] = day;
      allDays.push(day);
    }

    const weeks = [...columns.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([, days]) => days.filter(Boolean));

    if (weeks.length === 0) {
      return buildFallbackData(username, githubUrl);
    }

    allDays.sort((a, b) => a.date.localeCompare(b.date));
    const { activeDays, longestStreak, currentStreak } = computeStreaks(allDays);
    const monthLabels = buildMonthLabels(weeks);

    const latestActive = [...allDays].reverse().find((d) => d.count > 0) ?? allDays[allDays.length - 1] ?? null;

    return {
      username,
      profileUrl: githubUrl,
      totalContributions,
      currentStreak,
      longestStreak,
      activeDays,
      weeks,
      monthLabels,
      defaultDay: latestActive,
    };
  } catch (error) {
    console.error('GitHub contributions fetch fallback triggered:', error);
    return buildFallbackData(username, githubUrl);
  }
}

