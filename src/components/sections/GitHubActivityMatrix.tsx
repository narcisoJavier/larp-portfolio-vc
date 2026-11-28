"use client";
import React, { memo, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface RawContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionApiResponse {
  total?: Record<string, number>;
  contributions?: RawContributionDay[];
}

interface WeekColumn {
  monthLabel: string | null;
  days: (RawContributionDay | null)[];
}

interface GitHubActivityMatrixProps {
  username?: string;
}

const UTC_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const LEVEL_NODE_STYLE: Record<0 | 1 | 2 | 3 | 4, { r: number; fill: string }> = {
  0: { r: 1.6, fill: '#2C3935' },
  1: { r: 2.9, fill: '#1C5949' },
  2: { r: 3.8, fill: '#5EC2A6' },
  3: { r: 4.6, fill: '#F5F7F4' },
  4: { r: 5.3, fill: '#F07A67' },
};

const COL_STEP = 14;
const ROW_STEP = 13;
const TOP_OFFSET = 22;
const LEFT_OFFSET = 26;
const SKELETON_WEEKS = Array.from({ length: 53 }, (_, w) => w);
const SKELETON_ROWS = [0, 1, 2, 3, 4, 5, 6];

function clampLevel(rawLevel: number | undefined, count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (rawLevel === 1 || rawLevel === 2 || rawLevel === 3 || rawLevel === 4) return rawLevel;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

function formatUtcDate(iso: string): string {
  const dt = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(dt.getTime())) return iso;
  return `${UTC_MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}, ${dt.getUTCFullYear()}`;
}

export const GitHubActivityMatrix = memo(function GitHubActivityMatrix({
  username = 'narcisoJavier',
}: GitHubActivityMatrixProps) {
  const [days, setDays] = useState<RawContributionDay[]>([]);
  const [apiTotal, setApiTotal] = useState<number | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [hoveredDay, setHoveredDay] = useState<RawContributionDay | null>(null);
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);
  const [highlightStreak, setHighlightStreak] = useState<boolean>(true);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as ContributionApiResponse;
        if (!active) return;

        const normalized = Array.isArray(data.contributions)
          ? data.contributions
              .filter((d) => Boolean(d?.date))
              .sort((a, b) => a.date.localeCompare(b.date))
              .map((d) => ({
                date: d.date,
                count: typeof d.count === 'number' ? d.count : 0,
                level: clampLevel(d.level, typeof d.count === 'number' ? d.count : 0),
              }))
          : [];

        if (normalized.length === 0) throw new Error('Empty contributions payload');

        const totalLastYear =
          typeof data.total?.lastYear === 'number'
            ? data.total.lastYear
            : normalized.reduce((sum, item) => sum + item.count, 0);

        setDays(normalized);
        setApiTotal(totalLastYear);
        setStatus('ready');
      } catch {
        if (active) setStatus('error');
      }
    };

    load();
    return () => {
      active = false;
    };
  }, [username]);

  const metrics = useMemo(() => {
    if (days.length === 0) {
      return {
        weeks: [] as WeekColumn[],
        total: 0,
        activeDays: 0,
        currentStreak: 0,
        longestStreak: 0,
        longestStreakDates: new Set<string>(),
      };
    }

    let totalSum = 0;
    let activeDays = 0;

    let longestStreak = 0;
    let longestEndIdx = -1;
    let runLength = 0;

    for (let i = 0; i < days.length; i++) {
      const c = days[i].count;
      totalSum += c;
      if (c > 0) {
        activeDays += 1;
        runLength += 1;
        if (runLength >= longestStreak) {
          longestStreak = runLength;
          longestEndIdx = i;
        }
      } else {
        runLength = 0;
      }
    }

    const longestStreakDates = new Set<string>();
    if (longestStreak > 0 && longestEndIdx >= 0) {
      for (let i = longestEndIdx - longestStreak + 1; i <= longestEndIdx; i++) {
        if (days[i]) longestStreakDates.add(days[i].date);
      }
    }

    let currentStreak = 0;
    let ptr = days.length - 1;
    if (ptr >= 0 && days[ptr].count === 0) {
      ptr -= 1;
    }
    while (ptr >= 0 && days[ptr].count > 0) {
      currentStreak += 1;
      ptr -= 1;
    }

    const weeks: WeekColumn[] = [];
    const firstWeekday = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
    let currentWeek: (RawContributionDay | null)[] = Array.from(
      { length: firstWeekday },
      () => null,
    );
    let lastMonth = -1;

    for (const day of days) {
      const dt = new Date(`${day.date}T00:00:00Z`);
      const wd = dt.getUTCDay();

      if (wd === 0 && currentWeek.length > 0) {
        while (currentWeek.length < 7) currentWeek.push(null);
        const firstReal = currentWeek.find((d) => d !== null);
        const m = firstReal ? new Date(`${firstReal.date}T00:00:00Z`).getUTCMonth() : lastMonth;
        const label = m !== lastMonth ? UTC_MONTHS[m] : null;
        if (m !== lastMonth) lastMonth = m;
        weeks.push({ monthLabel: label, days: currentWeek });
        currentWeek = [];
      }

      currentWeek.push(day);
    }

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) currentWeek.push(null);
      const firstReal = currentWeek.find((d) => d !== null);
      const m = firstReal ? new Date(`${firstReal.date}T00:00:00Z`).getUTCMonth() : lastMonth;
      const label = m !== lastMonth ? UTC_MONTHS[m] : null;
      weeks.push({ monthLabel: label, days: currentWeek });
    }

    return {
      weeks,
      total: apiTotal ?? totalSum,
      activeDays,
      currentStreak,
      longestStreak,
      longestStreakDates,
    };
  }, [days, apiTotal]);

  const svgWidth = Math.max(SKELETON_WEEKS.length, metrics.weeks.length) * COL_STEP + LEFT_OFFSET + 8;

  return (
    <div className="mt-1.5 rounded-[2px] border border-[#2C3935] bg-[#151E1C] p-4 sm:p-5 space-y-4 text-[#F2F5F2]">
      {/* Top Telemetry Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1.5">
          <div className="flex items-baseline gap-2">
            <span className="font-display font-extrabold text-2xl sm:text-3xl leading-none text-[#F2F5F2] tabular-nums">
              {status === 'ready' ? metrics.total.toLocaleString('en-US') : '---'}
            </span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#96A59F]">
              Contributions · 12M
            </span>
          </div>

          {status === 'ready' && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[#96A59F] tabular-nums">
              <span>
                Best streak <strong className="text-[#F07A67]">{metrics.longestStreak}d</strong>
              </span>
              <span>
                Current <strong className="text-[#5EC2A6]">{metrics.currentStreak}d</strong>
              </span>
              <span>
                Active <strong className="text-[#F2F5F2]">{metrics.activeDays}d</strong>
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <p aria-live="polite" className="text-xs font-mono text-[#96A59F] min-w-[190px] sm:text-right">
            {hoveredDay ? (
              <>
                <span className="text-[#F2F5F2]">{formatUtcDate(hoveredDay.date)}</span>
                {' · '}
                <span className="text-[#5EC2A6]">
                  {hoveredDay.count} {hoveredDay.count === 1 ? 'commit' : 'commits'}
                </span>
              </>
            ) : (
              `@${username} · hover nodes`
            )}
          </p>

          {status === 'ready' && metrics.longestStreak > 0 && (
            <button
              type="button"
              onClick={() => setHighlightStreak((prev) => !prev)}
              aria-pressed={highlightStreak}
              className={`min-h-[36px] px-3 text-[11px] font-mono uppercase tracking-wider rounded-[2px] border transition-colors cursor-pointer ${
                highlightStreak
                  ? 'bg-[#B83B28] text-white border-[#B83B28]'
                  : 'bg-[#1D2926] text-[#96A59F] border-[#2C3935] hover:text-[#F2F5F2] hover:border-[#687570]'
              }`}
            >
              Streak {metrics.longestStreak}d
            </button>
          )}
        </div>
      </div>

      {/* Optical Circular Dot-Matrix Grid */}
      {status === 'error' ? (
        <div className="py-5 px-4 rounded-[2px] border border-[#2C3935] bg-[#1D2926]/50 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#96A59F]">
          <span>GitHub contribution telemetry is temporarily unavailable.</span>
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#F2F5F2] hover:text-[#F07A67] underline underline-offset-4"
          >
            <span>Open github.com/{username}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      ) : (
        <div className="overflow-x-auto pb-1">
          <svg
            viewBox={`0 0 ${svgWidth} 118`}
            className="min-w-[680px] w-full h-auto block select-none"
            role="img"
            aria-label={`GitHub contribution dot matrix for ${username}`}
            onMouseLeave={() => {
              setHoveredDay(null);
              setHoveredCol(null);
            }}
          >
            {/* Left Weekday Rail */}
            <g fill="#96A59F" fontSize="8.5" fontFamily="var(--font-mono), monospace">
              <text x="2" y={TOP_OFFSET + ROW_STEP * 1 + 3}>
                M
              </text>
              <text x="2" y={TOP_OFFSET + ROW_STEP * 3 + 3}>
                W
              </text>
              <text x="2" y={TOP_OFFSET + ROW_STEP * 5 + 3}>
                F
              </text>
            </g>

            {status === 'loading'
              ? SKELETON_WEEKS.map((w) => (
                  <g key={`sk-col-${w}`}>
                    {SKELETON_ROWS.map((r) => (
                      <circle
                        key={`sk-${w}-${r}`}
                        cx={LEFT_OFFSET + w * COL_STEP}
                        cy={TOP_OFFSET + r * ROW_STEP}
                        r={1.6}
                        fill="#2C3935"
                      />
                    ))}
                  </g>
                ))
              : metrics.weeks.map((week, wIdx) => {
                  const colX = LEFT_OFFSET + wIdx * COL_STEP;
                  const isColHovered = hoveredCol === wIdx;

                  return (
                    <g key={`wk-${wIdx}`}>
                      {isColHovered && (
                        <rect
                          x={colX - 6}
                          y={TOP_OFFSET - 6}
                          width={12}
                          height={ROW_STEP * 7}
                          rx={2}
                          fill="#1D2926"
                        />
                      )}

                      {week.monthLabel && wIdx < metrics.weeks.length - 1 && (
                        <text
                          x={colX - 3}
                          y={11}
                          fill="#96A59F"
                          fontSize="8.5"
                          fontFamily="var(--font-mono), monospace"
                        >
                          {week.monthLabel}
                        </text>
                      )}

                      {week.days.map((day, rIdx) => {
                        if (!day) return null;
                        const cy = TOP_OFFSET + rIdx * ROW_STEP;
                        const style = LEVEL_NODE_STYLE[day.level];
                        const inStreak = metrics.longestStreakDates.has(day.date);
                        const isHovered = hoveredDay?.date === day.date;
                        const dimmed =
                          highlightStreak &&
                          metrics.longestStreak > 0 &&
                          !inStreak &&
                          day.count > 0;

                        return (
                          <g key={day.date}>
                            {highlightStreak && inStreak && (
                              <circle
                                cx={colX}
                                cy={cy}
                                r={style.r + 2}
                                fill="none"
                                stroke="#F07A67"
                                strokeWidth="1"
                              />
                            )}
                            {isHovered && (
                              <circle
                                cx={colX}
                                cy={cy}
                                r={6.3}
                                fill="none"
                                stroke="#F5F7F4"
                                strokeWidth="1"
                              />
                            )}
                            <circle
                              cx={colX}
                              cy={cy}
                              r={style.r}
                              fill={style.fill}
                              opacity={dimmed ? 0.42 : 1}
                              tabIndex={day.count > 0 ? 0 : undefined}
                              aria-label={`${formatUtcDate(day.date)}: ${day.count} contributions`}
                              className="cursor-pointer outline-none"
                              onMouseEnter={() => {
                                setHoveredDay(day);
                                setHoveredCol(wIdx);
                              }}
                              onFocus={() => {
                                setHoveredDay(day);
                                setHoveredCol(wIdx);
                              }}
                            />
                          </g>
                        );
                      })}
                    </g>
                  );
                })}
          </svg>
        </div>
      )}

      {/* Compact Scale Legend + Profile Link */}
      <div className="pt-1 border-t border-[#2C3935] flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-[#96A59F]">
        <div className="inline-flex items-center gap-2.5">
          <span>Less</span>
          <span className="inline-flex items-center gap-2">
            {([0, 1, 2, 3, 4] as const).map((lvl) => {
              const s = LEVEL_NODE_STYLE[lvl];
              return (
                <svg key={lvl} width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <circle cx="7" cy="7" r={s.r} fill={s.fill} />
                </svg>
              );
            })}
          </span>
          <span>More</span>
        </div>

        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#F2F5F2] hover:text-[#F07A67] transition-colors"
        >
          <span>github.com/{username}</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
});

export default GitHubActivityMatrix;
