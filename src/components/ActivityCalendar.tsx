'use client';

import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Flame, 
  Trash2,
  Pencil,
  Plus,
} from 'lucide-react';
import { StudySession, StudyCategory } from '@/lib/types';
import { deleteStudySession, getSessionSeconds } from '@/lib/storage';
import { DAILY_BLOCKS } from '@/lib/roadmap-data';
import { StudyLogModal } from './StudyLogModal';

const HEATMAP_LEVELS = [
  { minHours: 7, cellClass: 'bg-emerald-300 text-zinc-950 font-bold', swatchClass: 'bg-emerald-300', label: '7h+' },
  { minHours: 6, cellClass: 'bg-emerald-400 text-zinc-950 font-bold', swatchClass: 'bg-emerald-400', label: '6h - 7h' },
  { minHours: 5, cellClass: 'bg-emerald-500 text-zinc-950 font-semibold', swatchClass: 'bg-emerald-500', label: '5h - 6h' },
  { minHours: 4, cellClass: 'bg-emerald-700 text-emerald-50 font-medium', swatchClass: 'bg-emerald-700', label: '4h - 5h' },
  { minHours: 2, cellClass: 'bg-emerald-800 text-emerald-200', swatchClass: 'bg-emerald-800', label: '2h - 4h' },
  { minHours: 1, cellClass: 'bg-emerald-900/80 text-emerald-300', swatchClass: 'bg-emerald-900/80', label: '1h - 2h' },
  { minHours: 0, cellClass: 'bg-emerald-950/70 border border-emerald-900/50 text-emerald-400', swatchClass: 'bg-emerald-950/70 border border-emerald-900/50', label: '< 1h' },
] as const;

const CATEGORY_BADGE_MAP: Record<StudyCategory, { label: string; className: string }> = {
  dsa: { label: 'DSA', className: 'bg-amber-500/10 text-amber-400 border border-amber-500/20' },
  system_design: { label: 'Sys Design', className: 'bg-blue-500/10 text-blue-400 border border-blue-500/20' },
  applied_ai: { label: 'Applied AI', className: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' },
  core_cs: { label: 'Core CS', className: 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' },
  revision: { label: 'Revision', className: 'bg-purple-500/10 text-purple-400 border border-purple-500/20' },
  mocks: { label: 'Mocks', className: 'bg-pink-500/10 text-pink-400 border border-pink-500/20' },
  other: { label: 'Other', className: 'bg-zinc-800 text-zinc-400 border border-zinc-700/60' },
};

type LogModalState =
  | { mode: 'add'; date: string }
  | { mode: 'edit'; date: string; session: StudySession }
  | null;

interface ActivityCalendarProps {
  sessions: StudySession[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
  onSessionDeleted: () => void;
  onSessionsChanged?: () => void;
}

export function ActivityCalendar({ 
  sessions, 
  selectedDate, 
  onSelectDate, 
  onSessionDeleted,
  onSessionsChanged,
}: ActivityCalendarProps) {
  const [todayStr, setTodayStr] = useState<string>('');
  const [viewDate, setViewDate] = useState<Date>(() => new Date(2026, 10, 1));
  const [logModalState, setLogModalState] = useState<LogModalState>(null);
  const notifySessionsChanged = onSessionsChanged ?? onSessionDeleted;

  useEffect(() => {
    const now = new Date();
    setTodayStr(now.toISOString().split('T')[0]);
    if (selectedDate) {
      const parts = selectedDate.split('-').map(Number);
      if (parts.length === 3 && !isNaN(parts[0]) && !isNaN(parts[1])) {
        setViewDate(new Date(parts[0], parts[1] - 1, 1));
        return;
      }
    }
    setViewDate(new Date(now.getFullYear(), now.getMonth(), 1));
  }, [selectedDate]);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth(); // 0 to 11

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    setViewDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(year, month + 1, 1));
  };

  const handleJumpToToday = () => {
    const now = new Date();
    setViewDate(new Date(now.getFullYear(), now.getMonth(), 1));
    onSelectDate(now.toISOString().split('T')[0]);
  };

  // Calendar math
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayWeekday = new Date(year, month, 1).getDay(); // 0 = Sunday

  // Sessions map by date: 'YYYY-MM-DD' => totalMinutes
  const dateMinutesMap: Record<string, number> = {};
  sessions.forEach((s) => {
    dateMinutesMap[s.session_date] = (dateMinutesMap[s.session_date] || 0) + s.duration_minutes;
  });

  // Calculate Streak
  let streak = 0;
  if (todayStr) {
    const checkDate = new Date(todayStr);
    while (true) {
      const dStr = checkDate.toISOString().split('T')[0];
      if (dateMinutesMap[dStr] && dateMinutesMap[dStr] > 0) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        // If today has no hours yet, check if yesterday had hours to continue streak
        if (dStr === todayStr) {
          checkDate.setDate(checkDate.getDate() - 1);
          const yStr = checkDate.toISOString().split('T')[0];
          if (dateMinutesMap[yStr] && dateMinutesMap[yStr] > 0) {
            continue;
          }
        }
        break;
      }
    }
  }

  // Monthly stats
  let activeDaysInMonth = 0;
  let totalMinutesInMonth = 0;
  for (let d = 1; d <= daysInMonth; d++) {
    const dStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const mins = dateMinutesMap[dStr] || 0;
    if (mins > 0) {
      activeDaysInMonth++;
      totalMinutesInMonth += mins;
    }
  }

  // Selected Day data (latest logged session at the top)
  const selectedDaySessions = sessions
    .filter((s) => s.session_date === selectedDate)
    .sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
  const selectedDayTotalSeconds = selectedDaySessions.reduce(
    (acc, s) => acc + getSessionSeconds(s),
    0
  );
  const selH = Math.floor(selectedDayTotalSeconds / 3600);
  const selM = Math.floor((selectedDayTotalSeconds % 3600) / 60);
  const selS = selectedDayTotalSeconds % 60;
  const selectedDayTimeFormatted = `${selH}h ${selM}m ${selS}s`;

  const blockSeconds = (blockNum: number) => {
    return selectedDaySessions
      .filter((s) => s.block_number === blockNum)
      .reduce((acc, s) => acc + getSessionSeconds(s), 0);
  };

  const formatHMS = (totalSec: number) => {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${h}h ${m}m ${s}s`;
  };

  const formatCompactDuration = (totalSec: number) => {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    if (h > 0) {
      return s > 0 ? `${h}h ${m}m ${s}s` : `${h}h ${m}m`;
    }
    return s > 0 ? `${m}m ${s}s` : `${m}m`;
  };

  const getIntensityClass = (minutes: number) => {
    if (minutes <= 0) return '';
    const hours = minutes / 60;
    return HEATMAP_LEVELS.find((lvl) => hours >= lvl.minHours)?.cellClass ?? '';
  };

  const handleDeleteSession = async (id: string) => {
    if (confirm('Delete this logged practice session?')) {
      await deleteStudySession(id);
      notifySessionsChanged();
    }
  };

  const openAddModal = () => {
    const fallbackDate = selectedDate || todayStr || new Date().toISOString().split('T')[0];
    setLogModalState({ mode: 'add', date: fallbackDate });
  };

  const openEditModal = (session: StudySession) => {
    setLogModalState({ mode: 'edit', date: session.session_date, session });
  };

  const handleLogSaved = (savedDate: string) => {
    setLogModalState(null);
    if (savedDate && savedDate !== selectedDate) {
      onSelectDate(savedDate);
    }
    notifySessionsChanged();
  };

  const getCategoryBadge = (cat: StudyCategory) => {
    const badge = CATEGORY_BADGE_MAP[cat] ?? CATEGORY_BADGE_MAP.other;
    return (
      <span
        className={`px-1.5 py-0.5 rounded text-[9px] leading-none font-semibold whitespace-nowrap shrink-0 ${badge.className}`}
      >
        {badge.label}
      </span>
    );
  };

  return (
    <div className="space-y-4">
      {/* Calendar Card (LeetCode Style) */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 sm:p-5 text-zinc-100">
        {/* Month Navigation */}
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <div className="flex items-center gap-1.5">
            <button
              onClick={handlePrevMonth}
              className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
              title="Previous Month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-semibold text-white tracking-wide">
              {monthNames[month]} {year}
            </span>
            <button
              onClick={handleNextMonth}
              className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition"
              title="Next Month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleJumpToToday}
            className="text-[11px] font-medium text-indigo-400 hover:text-indigo-300 px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800"
          >
            Today
          </button>
        </div>

        {/* Weekday Labels (S M T W T F S) */}
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-zinc-400 my-2.5">
          <span>S</span>
          <span>M</span>
          <span>T</span>
          <span>W</span>
          <span>T</span>
          <span>F</span>
          <span>S</span>
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1.5">
          {/* Leading empty spaces */}
          {Array.from({ length: firstDayWeekday }).map((_, i) => (
            <div key={`empty-${i}`} className="h-9 w-full" />
          ))}

          {/* Days */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const dayNum = i + 1;
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
            const minutes = dateMinutesMap[dateStr] || 0;
            const hours = (minutes / 60).toFixed(1);
            const isSelected = selectedDate === dateStr;
            const isToday = todayStr === dateStr;
            const isPast = dateStr < todayStr;
            const intensityClass = getIntensityClass(minutes);

            return (
              <button
                key={dateStr}
                onClick={() => onSelectDate(dateStr)}
                className={`h-9 rounded-lg flex flex-col items-center justify-center transition-colors relative text-xs cursor-pointer ${
                  isSelected
                    ? 'ring-1 ring-emerald-400 bg-zinc-800 font-semibold text-white'
                    : intensityClass
                      ? intensityClass
                      : isPast
                        ? 'bg-zinc-950/70 text-zinc-400 hover:bg-zinc-800/80 hover:text-zinc-200 border border-zinc-850'
                        : 'bg-zinc-950/40 text-zinc-600 hover:bg-zinc-850 hover:text-zinc-400 border border-zinc-850/50'
                }`}
                title={`${dateStr}: ${hours}h practiced`}
              >
                <span className="leading-none text-[12px]">{dayNum}</span>
                {minutes > 0 ? (
                  <span className="text-[10px] font-mono leading-none mt-0.5 opacity-80">
                    {hours}h
                  </span>
                ) : isPast ? (
                  <span className="text-[9px] leading-none mt-0.5 opacity-40">·</span>
                ) : null}

                {/* Today tiny indicator */}
                {isToday && !isSelected && (
                  <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-amber-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Footer: Streak & Heatmap Legend */}
        <div className="mt-4 pt-3 border-t border-zinc-800 flex flex-wrap items-center justify-between text-[11px] text-zinc-400 gap-2">
          <div className="flex items-center gap-1.5 font-medium">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-zinc-200">{streak}</span> days study streak
          </div>

          <div className="flex items-center gap-1.5 text-[10px] text-zinc-500">
            <span>Less</span>
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded bg-zinc-950 border border-zinc-800" title="0h" />
              {[...HEATMAP_LEVELS].reverse().map((lvl) => (
                <span
                  key={lvl.label}
                  className={`w-2.5 h-2.5 rounded ${lvl.swatchClass}`}
                  title={lvl.label}
                />
              ))}
            </div>
            <span>More</span>
          </div>
        </div>

        <div className="text-[10px] text-zinc-500 mt-1.5">
          {activeDaysInMonth} active days • {(totalMinutesInMonth / 60).toFixed(1)} hrs in {monthNames[month]}
        </div>
      </div>

      {/* Selected Day Details Inspector */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center justify-between pb-2.5 border-b border-zinc-800">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-zinc-500 font-semibold">
              Selected Day Activity
            </div>
            <h3 className="text-sm font-semibold text-white flex items-center gap-2 mt-0.5">
              <CalendarIcon className="w-4 h-4 text-emerald-400" />
              <span>{selectedDate}</span>
              {selectedDate === todayStr && (
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-medium">
                  Today
                </span>
              )}
            </h3>
          </div>

          <div className="text-right">
            <span className="text-xl sm:text-2xl font-bold font-mono text-emerald-400">
              {selectedDayTimeFormatted}
            </span>
            <span className="text-[11px] text-zinc-400 block font-normal">total practiced</span>
          </div>
        </div>

        {/* 4 Block Breakdown for Selected Day (with Conic Progress Borders) */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          {DAILY_BLOCKS.map((block) => {
            const bSec = blockSeconds(block.blockNumber);
            const targetSec = block.targetMinutes * 60;
            const pct = Math.min(100, Math.max(0, (bSec / targetSec) * 100));
            const baseBorder = '#27272a';
            const conicBorder: React.CSSProperties = pct > 0
              ? {
                  background: `conic-gradient(from 0deg at 50% 50%, #059669 0%, #10b981 ${pct}%, ${baseBorder} ${pct}%, ${baseBorder} 100%)`
                }
              : {
                  backgroundColor: baseBorder
                };

            const getBlockCategoryColor = (num: number) => {
              switch (num) {
                case 1: return 'text-amber-400';
                case 2: return 'text-blue-400';
                case 3: return 'text-emerald-400';
                case 4: return 'text-purple-400';
                default: return 'text-zinc-400';
              }
            };

            const getShortCategoryName = (cat: string) => {
              switch (cat) {
                case 'dsa': return 'DSA';
                case 'system_design': return 'SysDesign';
                case 'applied_ai': return 'Applied AI';
                case 'revision': return 'Revision';
                default: return 'Practice';
              }
            };

            return (
              <div
                key={block.blockNumber}
                className={`${pct > 0 ? 'p-[2.5px]' : 'p-[1.5px]'} rounded-xl transition-all`}
                style={conicBorder}
              >
                <div className="p-2.5 bg-zinc-950 rounded-[9.5px] h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-semibold uppercase ${getBlockCategoryColor(block.blockNumber)} truncate`}>
                      B{block.blockNumber}: {getShortCategoryName(block.category)}
                    </span>
                    {pct > 0 && (
                      <span className="text-[9px] font-mono font-medium text-emerald-400 shrink-0 ml-1">
                        {Math.round(pct)}%
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-bold font-mono text-zinc-100 mt-1">
                    {formatHMS(bSec)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sessions list for this day */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between gap-2">
            <div className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">
              Logged Sessions ({selectedDaySessions.length})
            </div>
            <button
              type="button"
              onClick={openAddModal}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-medium bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/25 transition cursor-pointer shrink-0"
              title="Add a manual study log for this day"
            >
              <Plus className="w-3 h-3" />
              <span>Add Log</span>
            </button>
          </div>

          {selectedDaySessions.length === 0 ? (
            <div className="text-center py-6 text-zinc-500 text-xs bg-zinc-950/40 rounded-xl border border-zinc-850">
              No sessions recorded on this day.
            </div>
          ) : (
            <div 
              className="space-y-2 max-h-96 overflow-y-auto no-scrollbar scrollbar-none"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {selectedDaySessions.map((s) => (
                <div
                  key={s.id}
                  className="p-2.5 bg-zinc-950/80 border border-zinc-850 rounded-xl flex items-start justify-between gap-2 text-xs"
                >
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-start gap-1.5 min-w-0">
                      <span className="mt-[1px] shrink-0 flex">
                        {getCategoryBadge(s.category)}
                      </span>
                      <span className="text-[11px] font-medium text-zinc-200 leading-tight break-words">
                        {s.title || 'Study Session'}
                      </span>
                    </div>
                    {s.notes && (
                      <p className="text-[10.5px] text-zinc-400 leading-relaxed bg-zinc-900/60 p-1.5 rounded border border-zinc-800/60 break-words">
                        {s.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <span className="font-mono text-[10px] text-zinc-300 font-semibold whitespace-nowrap mr-0.5">
                      {formatCompactDuration(getSessionSeconds(s))}
                    </span>
                    <button
                      type="button"
                      onClick={() => openEditModal(s)}
                      className="p-1 text-zinc-500 hover:text-indigo-400 transition cursor-pointer"
                      title="Edit session"
                      aria-label="Edit session"
                    >
                      <Pencil className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSession(s.id)}
                      className="p-1 text-zinc-500 hover:text-rose-400 transition cursor-pointer"
                      title="Delete session"
                      aria-label="Delete session"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {logModalState && (
        <StudyLogModal
          key={logModalState.mode === 'edit' ? `edit-${logModalState.session.id}` : `add-${logModalState.date}`}
          mode={logModalState.mode}
          initialDate={logModalState.date}
          session={logModalState.mode === 'edit' ? logModalState.session : null}
          onClose={() => setLogModalState(null)}
          onSaved={handleLogSaved}
        />
      )}
    </div>
  );
}
