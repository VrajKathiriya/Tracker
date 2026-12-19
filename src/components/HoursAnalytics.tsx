'use client';

import React, { useSyncExternalStore } from 'react';
import {
  Calendar,
  Clock,
  TrendingUp,
  Award,
  Trash2,
} from 'lucide-react';
import { StudySession, StudyCategory } from '@/lib/types';
import { deleteStudySession } from '@/lib/storage';

const WEEKLY_TARGET_HOURS = 40;
const MONTHLY_TARGET_HOURS = 160;
const GRAND_TARGET_HOURS = 1760;

export const SUBJECT_CARDS: {
  category: StudyCategory;
  label: string;
  shortLabel: string;
  colorClass: string;
  planText: string;
  targetHours: number;
}[] = [
  { category: 'dsa', label: 'DSA (Python)', shortLabel: 'DSA', colorClass: 'text-amber-400', planText: 'Plan: 18h (P1)', targetHours: 609 },
  { category: 'system_design', label: 'System Design', shortLabel: 'Sys Design', colorClass: 'text-blue-400', planText: 'Plan: 9h (P1)', targetHours: 440 },
  { category: 'applied_ai', label: 'Applied AI', shortLabel: 'Applied AI', colorClass: 'text-emerald-400', planText: 'Plan: 9h (P1)', targetHours: 297 },
  { category: 'core_cs', label: 'Core CS', shortLabel: 'Core CS', colorClass: 'text-cyan-400', planText: 'Months 7-10', targetHours: 63 },
  { category: 'revision', label: 'Revision / Buffer', shortLabel: 'Revision', colorClass: 'text-purple-400', planText: 'Plan: 4h', targetHours: 153 },
];

const emptySubscribe = () => () => {};
const getClientDateToken = () => {
  const now = new Date();
  return `${now.toISOString().split('T')[0]}|${now.getDay()}`;
};
const getServerDateToken = () => '';

function getWeekMondayKey(dateStr: string): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return '';
  const dt = new Date(parts[0], parts[1] - 1, parts[2]);
  const day = dt.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  dt.setDate(dt.getDate() + diff);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function formatWeekRange(mondayKey: string): string {
  const parts = mondayKey.split('-').map(Number);
  if (parts.length !== 3 || parts.some(isNaN)) return mondayKey;
  const start = new Date(parts[0], parts[1] - 1, parts[2]);
  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  const fmt = (d: Date) =>
    d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return `${fmt(start)} – ${fmt(end)}, ${end.getFullYear()}`;
}

export function getCategoryHours(sessionsList: StudySession[], cat: StudyCategory): number {
  const mins = sessionsList
    .filter(s => s.category === cat)
    .reduce((acc, s) => acc + s.duration_minutes, 0);
  return mins / 60;
}

function useClientDateInfo() {
  const dateToken = useSyncExternalStore(
    emptySubscribe,
    getClientDateToken,
    getServerDateToken
  );
  const [todayStr = '', dayStr] = dateToken ? dateToken.split('|') : ['', '1'];
  const currentDayOfWeek = Number(dayStr) || 0;
  const currentWeekMondayKey = todayStr ? getWeekMondayKey(todayStr) : '';
  return { todayStr, currentDayOfWeek, currentWeekMondayKey };
}

interface SummarySectionProps {
  sessions: StudySession[];
  currentWeek: number;
}

/** Top 4 KPI summary cards (Today, This Week, This Month, 10-Month Goal). */
export function HoursSummaryCards({ sessions, currentWeek }: SummarySectionProps) {
  const { todayStr, currentDayOfWeek, currentWeekMondayKey } = useClientDateInfo();

  // Daily target: Sunday = 2.5h, Weekday = 6.5h, Saturday = 6.5h
  const dailyTargetHours = currentDayOfWeek === 0 ? 2.5 : 6.5;

  // 1. Calculate Today's Hours
  const todaySessions = todayStr ? sessions.filter(s => s.session_date === todayStr) : [];
  const todayMinutes = todaySessions.reduce((acc, s) => acc + s.duration_minutes, 0);
  const todayHours = todayMinutes / 60;
  const todayProgressPercent = Math.min(100, (todayHours / dailyTargetHours) * 100);

  // 2. Calculate This Week's Hours (Monday to Sunday)
  const thisWeekSessions = currentWeekMondayKey
    ? sessions.filter(s => getWeekMondayKey(s.session_date) === currentWeekMondayKey)
    : [];

  const weekMinutes = thisWeekSessions.reduce((acc, s) => acc + s.duration_minutes, 0);
  const weekHours = weekMinutes / 60;
  const weekProgressPercent = Math.min(100, (weekHours / WEEKLY_TARGET_HOURS) * 100);

  // 3. Calculate This Month's Hours
  const currentMonthStr = todayStr ? todayStr.substring(0, 7) : ''; // YYYY-MM
  const monthSessions = currentMonthStr ? sessions.filter(s => s.session_date.startsWith(currentMonthStr)) : [];
  const monthMinutes = monthSessions.reduce((acc, s) => acc + s.duration_minutes, 0);
  const monthHours = monthMinutes / 60;
  const monthProgressPercent = Math.min(100, (monthHours / MONTHLY_TARGET_HOURS) * 100);

  // 4. Overall 10-Month Cumulative Hours
  const totalMinutes = sessions.reduce((acc, s) => acc + s.duration_minutes, 0);
  const totalHours = totalMinutes / 60;
  const totalProgressPercent = Math.min(100, (totalHours / GRAND_TARGET_HOURS) * 100);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {/* Daily Card */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
        <div className="flex items-center justify-between text-zinc-400 mb-2">
          <span className="text-[11px] font-medium uppercase tracking-wider">Today&apos;s Hours</span>
          <Clock className="w-3.5 h-3.5 text-zinc-400" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-white font-mono">{todayHours.toFixed(1)}</span>
          <span className="text-[11px] text-zinc-400">/ {dailyTargetHours}h target</span>
        </div>
        {/* Progress bar */}
        <div className="w-full bg-zinc-800 rounded-full h-1.5 mt-2.5 overflow-hidden">
          <div 
            className={`h-full transition-all duration-300 ${todayHours >= dailyTargetHours ? 'bg-emerald-500' : 'bg-zinc-400'}`} 
            style={{ width: `${todayProgressPercent}%` }}
          />
        </div>
        <div className="text-[10px] text-zinc-500 mt-2 flex justify-between">
          <span>{todaySessions.length} session(s) today</span>
          <span>{Math.round(todayProgressPercent)}%</span>
        </div>
      </div>

      {/* Weekly Card */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
        <div className="flex items-center justify-between text-zinc-400 mb-2">
          <span className="text-[11px] font-medium uppercase tracking-wider">This Week (Wk {currentWeek})</span>
          <Calendar className="w-3.5 h-3.5 text-zinc-400" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-white font-mono">{weekHours.toFixed(1)}</span>
          <span className="text-[11px] text-zinc-400">/ {WEEKLY_TARGET_HOURS}h target</span>
        </div>
        <div className="w-full bg-zinc-800 rounded-full h-1.5 mt-2.5 overflow-hidden">
          <div 
            className={`h-full transition-all duration-300 ${weekHours >= WEEKLY_TARGET_HOURS ? 'bg-emerald-500' : 'bg-emerald-600'}`} 
            style={{ width: `${weekProgressPercent}%` }}
          />
        </div>
        <div className="text-[10px] text-zinc-500 mt-2 flex justify-between">
          <span>{WEEKLY_TARGET_HOURS - weekHours > 0 ? `${(WEEKLY_TARGET_HOURS - weekHours).toFixed(1)}h remaining` : 'Target achieved!'}</span>
          <span>{Math.round(weekProgressPercent)}%</span>
        </div>
      </div>

      {/* Monthly Card */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
        <div className="flex items-center justify-between text-zinc-400 mb-2">
          <span className="text-[11px] font-medium uppercase tracking-wider">This Month</span>
          <TrendingUp className="w-3.5 h-3.5 text-zinc-400" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-white font-mono">{monthHours.toFixed(1)}</span>
          <span className="text-[11px] text-zinc-400">/ ~{MONTHLY_TARGET_HOURS}h target</span>
        </div>
        <div className="w-full bg-zinc-800 rounded-full h-1.5 mt-2.5 overflow-hidden">
          <div 
            className="h-full bg-zinc-400 transition-all duration-300" 
            style={{ width: `${monthProgressPercent}%` }}
          />
        </div>
        <div className="text-[10px] text-zinc-500 mt-2 flex justify-between">
          <span>Current Month</span>
          <span>{Math.round(monthProgressPercent)}%</span>
        </div>
      </div>

      {/* 10-Month Overall Trajectory */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
        <div className="flex items-center justify-between text-zinc-400 mb-2">
          <span className="text-[11px] font-medium uppercase tracking-wider">10-Month Goal</span>
          <Award className="w-3.5 h-3.5 text-zinc-400" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-white font-mono">{totalHours.toFixed(1)}</span>
          <span className="text-[11px] text-zinc-400">/ 1,760h</span>
        </div>
        <div className="w-full bg-zinc-800 rounded-full h-1.5 mt-2.5 overflow-hidden">
          <div 
            className="h-full bg-emerald-500 transition-all duration-300" 
            style={{ width: `${totalProgressPercent}%` }}
          />
        </div>
        <div className="text-[10px] text-zinc-500 mt-2 flex justify-between">
          <span>Goal: 44 Weeks</span>
          <span>{totalProgressPercent.toFixed(1)}%</span>
        </div>
      </div>
    </div>
  );
}

/** Stacked weekly subject breakdown cards (scrollable without scrollbar on desktop). */
export function WeeklyAnalysisStack({ sessions, currentWeek }: SummarySectionProps) {
  const { currentWeekMondayKey } = useClientDateInfo();

  // Group all sessions by Monday week key, newest week first (always include current week)
  const weeklyBucketsMap: Record<string, StudySession[]> = {};
  if (currentWeekMondayKey) {
    weeklyBucketsMap[currentWeekMondayKey] = [];
  }
  sessions.forEach((s) => {
    const wkKey = getWeekMondayKey(s.session_date);
    if (!wkKey) return;
    if (!weeklyBucketsMap[wkKey]) {
      weeklyBucketsMap[wkKey] = [];
    }
    weeklyBucketsMap[wkKey].push(s);
  });

  const sortedWeekKeys = Object.keys(weeklyBucketsMap).sort((a, b) => b.localeCompare(a));

  return (
    <div
      className="space-y-4 lg:max-h-[420px] lg:overflow-y-auto no-scrollbar scrollbar-none"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      {sortedWeekKeys.map((wkKey) => {
        const wkSessions = weeklyBucketsMap[wkKey];
        const isCurrentWeek = wkKey === currentWeekMondayKey;
        const wkPracticedHrs = wkSessions.reduce((acc, s) => acc + s.duration_minutes, 0) / 60;
        const wkPct = Math.min(100, Math.round((wkPracticedHrs / WEEKLY_TARGET_HOURS) * 100));

        return (
          <div key={wkKey} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-semibold text-zinc-200 uppercase tracking-wider">
                  {isCurrentWeek ? `This Week (Wk ${currentWeek})` : 'Past Week'}
                </h3>
                <span className="text-[11px] text-zinc-400 font-normal">
                  {formatWeekRange(wkKey)}
                </span>
                {isCurrentWeek && (
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Current
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 text-xs">
                <div className="flex items-center gap-1.5 font-mono">
                  <span className={`font-bold ${wkPracticedHrs >= WEEKLY_TARGET_HOURS ? 'text-emerald-400' : 'text-white'}`}>
                    {wkPracticedHrs.toFixed(1)}h
                  </span>
                  <span className="text-zinc-500">/</span>
                  <span className="text-zinc-300 font-semibold">{WEEKLY_TARGET_HOURS}h</span>
                  <span className="text-[11px] text-zinc-400">({wkPct}%)</span>
                </div>
              </div>
            </div>

            {/* Weekly Progress Bar */}
            <div className="w-full bg-zinc-800 rounded-full h-1.5 mb-3.5 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${wkPracticedHrs >= WEEKLY_TARGET_HOURS ? 'bg-emerald-500' : 'bg-emerald-600'}`}
                style={{ width: `${wkPct}%` }}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
              {SUBJECT_CARDS.map((card) => (
                <div key={card.category} className="p-2.5 bg-zinc-950 border border-zinc-800/80 rounded-lg">
                  <span className={`text-[11px] ${card.colorClass} font-medium`}>{card.label}</span>
                  <div className="text-base font-bold text-white font-mono mt-0.5">
                    {getCategoryHours(wkSessions, card.category).toFixed(1)}h
                  </div>
                  <span className="text-[10px] text-zinc-500">{card.planText}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface HoursAnalyticsProps {
  sessions: StudySession[];
  onSessionDeleted?: () => void;
  currentWeek: number;
}

export function HoursAnalytics({ sessions, onSessionDeleted, currentWeek }: HoursAnalyticsProps) {
  const handleDelete = async (id: string) => {
    if (confirm('Delete this logged study session?')) {
      await deleteStudySession(id);
      onSessionDeleted?.();
    }
  };

  const getCategoryBadge = (cat: StudyCategory) => {
    switch (cat) {
      case 'dsa':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">DSA (Python)</span>;
      case 'system_design':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">System Design</span>;
      case 'applied_ai':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Applied AI</span>;
      case 'core_cs':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">Core CS</span>;
      case 'revision':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">Revision</span>;
      case 'mocks':
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-pink-500/10 text-pink-400 border border-pink-500/20">Mocks</span>;
      default:
        return <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-zinc-800 text-zinc-300">Other</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* 4 Stat Cards: Daily, Weekly, Monthly, 10-Month Overall */}
      <HoursSummaryCards sessions={sessions} currentWeek={currentWeek} />

      {/* Weekly Subject Split Stack (Newest Week on Top) */}
      <WeeklyAnalysisStack sessions={sessions} currentWeek={currentWeek} />

      {/* Recent Sessions Table (hidden for now) */}
      {false && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 sm:p-5">
          <h3 className="text-xs font-semibold text-zinc-200 uppercase tracking-wider mb-3 flex items-center justify-between">
            <span>Recent Logged Sessions</span>
            <span className="text-zinc-500 font-normal">{sessions.length} total entries</span>
          </h3>

          {sessions.length === 0 ? (
            <div className="text-center py-8 text-zinc-500 text-xs">
              No study sessions logged yet. Use the timer above or click &quot;Log Study Session&quot; to add your first block.
            </div>
          ) : (
            <div 
              className="overflow-x-auto no-scrollbar scrollbar-none"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              <table className="w-full text-left text-xs text-zinc-300">
                <thead className="text-[11px] uppercase tracking-wider text-zinc-400 border-b border-zinc-800">
                  <tr>
                    <th className="pb-2 font-medium">Date</th>
                    <th className="pb-2 font-medium">Track</th>
                    <th className="pb-2 font-medium">Title / Topic</th>
                    <th className="pb-2 font-medium text-right">Duration</th>
                    <th className="pb-2 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-850">
                  {sessions.slice(0, 8).map((s) => (
                    <tr key={s.id} className="hover:bg-zinc-850/50 transition">
                      <td className="py-2.5 font-mono text-zinc-400 whitespace-nowrap">{s.session_date}</td>
                      <td className="py-2.5 whitespace-nowrap">{getCategoryBadge(s.category)}</td>
                      <td className="py-2.5 font-medium text-zinc-200">
                        <div>{s.title || 'Study Session'}</div>
                        {s.notes && <div className="text-[11px] text-zinc-400 line-clamp-1">{s.notes}</div>}
                      </td>
                      <td className="py-2.5 font-mono text-right text-zinc-100 whitespace-nowrap">
                        {s.duration_seconds !== undefined && s.duration_seconds > 0
                          ? `${Math.floor(s.duration_seconds / 60)}m ${s.duration_seconds % 60}s (${(s.duration_seconds / 3600).toFixed(2)}h)`
                          : `${s.duration_minutes}m (${(s.duration_minutes / 60).toFixed(1)}h)`}
                      </td>
                      <td className="py-2.5 text-right whitespace-nowrap">
                        <button
                          onClick={() => handleDelete(s.id)}
                          className="p-1 rounded text-zinc-500 hover:text-red-400 hover:bg-zinc-800 transition"
                          title="Delete session"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
