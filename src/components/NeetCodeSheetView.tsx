'use client';

import React, { useMemo, useState } from 'react';
import {
  BarChart2,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  FileText,
  Lock,
  PlayCircle,
  RotateCw,
  Save,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  NeetCodeProblem,
  getLeetCodeUrl,
} from '@/lib/neetcode-data';
import { NeetCodeProgressMap, ProblemDifficulty } from '@/lib/types';

type SheetMode = 'difficulty' | 'division';
type BucketKey = 'Easy' | 'Medium' | 'Hard';

interface NeetCodeSheetViewProps {
  sheetTitle: string;
  problems: NeetCodeProblem[];
  topics: readonly string[];
  mode?: SheetMode;
  progressMap: NeetCodeProgressMap;
  onToggleSolved: (problem: NeetCodeProblem) => void;
  onToggleRevised: (problem: NeetCodeProblem) => void;
  onSaveNote: (problem: NeetCodeProblem, note: string) => void;
}

type StatusFilter = 'ALL' | 'TODO' | 'SOLVED' | 'NEEDS_REVISION' | 'REVISED' | 'WITH_NOTES';

const DIFFICULTY_STYLES: Record<ProblemDifficulty, string> = {
  Easy: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Hard: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
};

const DIVISION_DOT_CLASSES: Record<1 | 2 | 3, string> = {
  1: 'bg-emerald-400',
  2: 'bg-amber-400',
  3: 'bg-rose-400',
};

const DIVISION_TEXT_CLASSES: Record<1 | 2 | 3, string> = {
  1: 'text-emerald-400',
  2: 'text-amber-400',
  3: 'text-rose-400',
};

const DIFFICULTY_META: Array<{ key: BucketKey; label: string; textClass: string }> = [
  { key: 'Easy', label: 'Easy', textClass: 'text-emerald-400' },
  { key: 'Medium', label: 'Medium', textClass: 'text-amber-400' },
  { key: 'Hard', label: 'Hard', textClass: 'text-rose-400' },
];

function getDisplayDifficulty(
  problem: NeetCodeProblem,
  isDivisionMode: boolean
): ProblemDifficulty | undefined {
  return isDivisionMode ? problem.leetcodeDifficulty : problem.difficulty;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number): string {
  const sweep = endAngle - startAngle;
  if (sweep <= 0) return '';
  const clampedEnd = sweep >= 359.9 ? startAngle + 359.9 : endAngle;
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, clampedEnd);
  const largeArcFlag = clampedEnd - startAngle > 180 ? 1 : 0;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArcFlag} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

interface ArcSegment {
  key: ProblemDifficulty;
  startAngle: number;
  endAngle: number;
  trackColor: string;
  fillColor: string;
}

const ARC_SEGMENTS: ArcSegment[] = [
  {
    key: 'Easy',
    startAngle: 140,
    endAngle: 198,
    trackColor: 'rgba(16, 185, 129, 0.22)',
    fillColor: '#10b981',
  },
  {
    key: 'Medium',
    startAngle: 210,
    endAngle: 336,
    trackColor: 'rgba(245, 158, 11, 0.22)',
    fillColor: '#f59e0b',
  },
  {
    key: 'Hard',
    startAngle: 348,
    endAngle: 400,
    trackColor: 'rgba(244, 63, 94, 0.22)',
    fillColor: '#f43f5e',
  },
];

export function NeetCodeSheetView({
  sheetTitle,
  problems,
  topics,
  mode = 'difficulty',
  progressMap,
  onToggleSolved,
  onToggleRevised,
  onSaveNote,
}: NeetCodeSheetViewProps) {
  const isDivisionMode = mode === 'division';
  const [searchQuery, setSearchQuery] = useState('');
  const [filterBucket, setFilterBucket] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<StatusFilter>('ALL');
  const [filterTopic, setFilterTopic] = useState<string>('ALL');
  // Collapsed all by default: track explicitly expanded topic names
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>({});
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  const stats = useMemo(() => {
    const totals: Record<BucketKey, number> = { Easy: 0, Medium: 0, Hard: 0 };
    const solvedByDiff: Record<BucketKey, number> = { Easy: 0, Medium: 0, Hard: 0 };
    const revisedByDiff: Record<BucketKey, number> = { Easy: 0, Medium: 0, Hard: 0 };
    const unrated = { total: 0, solved: 0, revised: 0 };
    const topicCounts: Record<string, { total: number; solved: number; revised: number }> = {};
    const subtopicCounts: Record<string, { total: number; solved: number }> = {};

    for (const topic of topics) {
      topicCounts[topic] = { total: 0, solved: 0, revised: 0 };
    }

    let totalSolved = 0;
    let totalRevised = 0;
    let needsRevision = 0;
    let totalWithNotes = 0;

    for (const p of problems) {
      const state = progressMap[p.id];
      const isSolved = Boolean(state?.solved);
      const isRevised = Boolean(state?.revised);
      const hasNote = Boolean(state?.note?.trim());
      const diff = getDisplayDifficulty(p, isDivisionMode);

      if (diff) {
        totals[diff] += 1;
      } else {
        unrated.total += 1;
      }
      if (!topicCounts[p.topic]) {
        topicCounts[p.topic] = { total: 0, solved: 0, revised: 0 };
      }
      topicCounts[p.topic].total += 1;

      if (p.subtopic) {
        const subKey = `${p.topic}::${p.subtopic}`;
        if (!subtopicCounts[subKey]) {
          subtopicCounts[subKey] = { total: 0, solved: 0 };
        }
        subtopicCounts[subKey].total += 1;
        if (isSolved) {
          subtopicCounts[subKey].solved += 1;
        }
      }

      if (hasNote) {
        totalWithNotes += 1;
      }

      if (isSolved) {
        totalSolved += 1;
        if (diff) {
          solvedByDiff[diff] += 1;
        } else {
          unrated.solved += 1;
        }
        topicCounts[p.topic].solved += 1;
        if (!isRevised) {
          needsRevision += 1;
        }
      }

      if (isRevised) {
        totalRevised += 1;
        if (diff) {
          revisedByDiff[diff] += 1;
        } else {
          unrated.revised += 1;
        }
        topicCounts[p.topic].revised += 1;
      }
    }

    const activeTopics = topics.filter((t) => topicCounts[t]?.total > 0);

    return {
      total: problems.length,
      totalSolved,
      totalRevised,
      needsRevision,
      totalWithNotes,
      totals,
      solvedByDiff,
      revisedByDiff,
      unrated,
      topicCounts,
      subtopicCounts,
      activeTopics,
    };
  }, [problems, topics, progressMap, isDivisionMode]);

  const filteredByTopic = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const groups: { topic: string; index: number; items: NeetCodeProblem[] }[] = [];

    stats.activeTopics.forEach((topic, idx) => {
      if (filterTopic !== 'ALL' && filterTopic !== topic) return;

      const items = problems.filter((p) => {
        if (p.topic !== topic) return false;
        const diff = getDisplayDifficulty(p, isDivisionMode);
        if (filterBucket !== 'ALL') {
          if (filterBucket === 'OTHER') {
            if (diff !== undefined) return false;
          } else if (diff !== filterBucket) {
            return false;
          }
        }

        const state = progressMap[p.id];
        const isSolved = Boolean(state?.solved);
        const isRevised = Boolean(state?.revised);
        const hasNote = Boolean(state?.note?.trim());

        if (filterStatus === 'SOLVED' && !isSolved) return false;
        if (filterStatus === 'TODO' && isSolved) return false;
        if (filterStatus === 'REVISED' && !isRevised) return false;
        if (filterStatus === 'NEEDS_REVISION' && (!isSolved || isRevised)) return false;
        if (filterStatus === 'WITH_NOTES' && !hasNote) return false;

        if (q) {
          const matchesTitle = p.title.toLowerCase().includes(q);
          const matchesTopic = p.topic.toLowerCase().includes(q);
          const matchesSubtopic = Boolean(p.subtopic && p.subtopic.toLowerCase().includes(q));
          const matchesDivisionShort =
            p.division !== undefined && `div ${p.division}`.includes(q);
          const matchesNote = Boolean(state?.note && state.note.toLowerCase().includes(q));
          const matchesLc = p.lcNumber !== undefined && String(p.lcNumber).includes(q);
          const matchesOrder = String(p.number) === q;
          if (
            !matchesTitle &&
            !matchesTopic &&
            !matchesSubtopic &&
            !matchesDivisionShort &&
            !matchesNote &&
            !matchesLc &&
            !matchesOrder
          ) {
            return false;
          }
        }

        return true;
      });

      if (items.length > 0) {
        groups.push({ topic, index: idx + 1, items });
      }
    });

    return groups;
  }, [problems, stats.activeTopics, searchQuery, filterBucket, filterStatus, filterTopic, progressMap, isDivisionMode]);

  const autoExpandForSearchOrTopic = searchQuery.trim() !== '' || filterTopic !== 'ALL';

  const isTopicExpanded = (topic: string) => {
    if (autoExpandForSearchOrTopic) {
      return expandedTopics[topic] !== false;
    }
    return Boolean(expandedTopics[topic]);
  };

  const visibleTopicNames = useMemo(
    () => filteredByTopic.map((g) => g.topic),
    [filteredByTopic]
  );

  const allExpanded =
    visibleTopicNames.length > 0 && visibleTopicNames.every((name) => isTopicExpanded(name));

  const handleToggleTopicCollapse = (topic: string) => {
    const currentlyExpanded = isTopicExpanded(topic);
    setExpandedTopics((prev) => ({
      ...prev,
      [topic]: !currentlyExpanded,
    }));
  };

  const handleToggleAll = () => {
    if (allExpanded) {
      if (autoExpandForSearchOrTopic) {
        const next: Record<string, boolean> = {};
        for (const name of visibleTopicNames) {
          next[name] = false;
        }
        setExpandedTopics(next);
      } else {
        setExpandedTopics({});
      }
    } else {
      const next: Record<string, boolean> = {};
      for (const name of visibleTopicNames) {
        next[name] = true;
      }
      setExpandedTopics(next);
    }
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    filterBucket !== 'ALL' ||
    filterStatus !== 'ALL' ||
    filterTopic !== 'ALL';

  const resetFilters = () => {
    setSearchQuery('');
    setFilterBucket('ALL');
    setFilterStatus('ALL');
    setFilterTopic('ALL');
    setExpandedTopics({});
  };

  const handleOpenNoteEditor = (problem: NeetCodeProblem) => {
    const rowKey = problem.rowKey ?? problem.id;
    if (editingNoteId === rowKey) {
      setEditingNoteId(null);
      setNoteDraft('');
    } else {
      setEditingNoteId(rowKey);
      setNoteDraft(progressMap[problem.id]?.note || '');
    }
  };

  const handleSaveNoteDraft = (problem: NeetCodeProblem) => {
    onSaveNote(problem, noteDraft);
    setEditingNoteId(null);
    setNoteDraft('');
  };

  const handleDeleteNote = (problem: NeetCodeProblem) => {
    onSaveNote(problem, '');
    setEditingNoteId(null);
    setNoteDraft('');
  };

  const revisedPercent = Math.round((stats.totalRevised / stats.total) * 100);
  const matchingCount = filteredByTopic.reduce((acc, g) => acc + g.items.length, 0);

  return (
    <div className="space-y-6">
      {/* Top Row: Segmented Progress Card (Screenshot Style) + Revision & Controls Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Segmented Arc Progress Card */}
        <div className="lg:col-span-5 bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-3">
            <BarChart2 className="w-4 h-4 text-amber-400" />
            <h2 className="text-sm font-semibold text-white">{sheetTitle}</h2>
          </div>

          <div className="flex items-center justify-between gap-4 my-auto">
            {/* Easy / Medium / Hard (+ Other for non-LeetCode rows) Counts */}
            <div className="space-y-3 flex-1 max-w-[165px]">
              {DIFFICULTY_META.map((bucket) => (
                <div key={bucket.key} className="flex items-center justify-between text-xs sm:text-sm">
                  <span className={`font-semibold ${bucket.textClass}`}>{bucket.label}</span>
                  <span className="font-mono text-zinc-300">
                    {stats.solvedByDiff[bucket.key]}
                    <span className="text-zinc-500">/{stats.totals[bucket.key]}</span>
                  </span>
                </div>
              ))}
              {stats.unrated.total > 0 && (
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-semibold text-zinc-400">Other</span>
                  <span className="font-mono text-zinc-300">
                    {stats.unrated.solved}
                    <span className="text-zinc-500">/{stats.unrated.total}</span>
                  </span>
                </div>
              )}
            </div>

            {/* Segmented Multi-Color Horseshoe Gauge */}
            <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 128 128" className="w-full h-full">
                {ARC_SEGMENTS.map((seg) => {
                  const totalForDiff = stats.totals[seg.key];
                  const solvedForDiff = stats.solvedByDiff[seg.key];
                  const ratio = totalForDiff > 0 ? Math.min(1, solvedForDiff / totalForDiff) : 0;
                  const span = seg.endAngle - seg.startAngle;
                  const trackPath = describeArc(64, 64, 52, seg.startAngle, seg.endAngle);
                  const fillAngle =
                    solvedForDiff > 0
                      ? seg.startAngle + Math.max(1.8, span * ratio)
                      : seg.startAngle;
                  const fillPath =
                    solvedForDiff > 0 ? describeArc(64, 64, 52, seg.startAngle, fillAngle) : '';

                  return (
                    <g key={seg.key}>
                      <path
                        d={trackPath}
                        fill="none"
                        stroke={seg.trackColor}
                        strokeWidth={7}
                        strokeLinecap="round"
                      />
                      {fillPath && (
                        <path
                          d={fillPath}
                          fill="none"
                          stroke={seg.fillColor}
                          strokeWidth={7}
                          strokeLinecap="round"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pt-1">
                <span className="text-3xl font-bold font-mono text-white leading-none">
                  {stats.totalSolved}
                </span>
                <span className="text-[11px] font-mono text-zinc-400 mt-1">/{stats.total}</span>
                <span className="text-[11px] text-zinc-400 mt-0.5">Solved</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Revision Tracker & Filters Card */}
        <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          {/* Revision Progress Summary */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <RotateCw className="w-4 h-4 text-indigo-400" />
                <span className="text-sm font-semibold text-white">Revision Progress</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-zinc-300 font-semibold">
                  {stats.totalRevised}
                  <span className="text-zinc-500">/{stats.total}</span>
                </span>
                <span className="text-zinc-400">Revised</span>
                <span className="px-1.5 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/25 text-[10px] font-semibold">
                  {revisedPercent}%
                </span>
              </div>
            </div>

            <div className="w-full h-2 bg-zinc-950 rounded-full overflow-hidden border border-zinc-800">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
                style={{ width: `${revisedPercent}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400">
              <div className="flex flex-wrap items-center gap-3 font-mono">
                {DIFFICULTY_META.map((bucket) => (
                  <span key={bucket.key}>
                    {bucket.label}{' '}
                    <span className={`${bucket.textClass} font-semibold`}>
                      {stats.revisedByDiff[bucket.key]}/{stats.totals[bucket.key]}
                    </span>
                  </span>
                ))}
                {stats.unrated.total > 0 && (
                  <span>
                    Other{' '}
                    <span className="text-zinc-300 font-semibold">
                      {stats.unrated.revised}/{stats.unrated.total}
                    </span>
                  </span>
                )}
              </div>
              <span>
                Pending revision:{' '}
                <span className="font-mono font-semibold text-zinc-200">{stats.needsRevision}</span>
              </span>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="space-y-2.5 pt-3 border-t border-zinc-800">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search problem #, title, topic, or notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-9 pr-8 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-indigo-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-2 text-zinc-500 hover:text-zinc-300 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <select
                value={filterBucket}
                onChange={(e) => setFilterBucket(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="ALL">All Difficulties</option>
                {DIFFICULTY_META.map((bucket) => (
                  <option key={bucket.key} value={bucket.key}>
                    {bucket.label}
                  </option>
                ))}
                {stats.unrated.total > 0 && <option value="OTHER">Other (Non-LC)</option>}
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as StatusFilter)}
                className="bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="ALL">All Status</option>
                <option value="TODO">Unsolved ({stats.total - stats.totalSolved})</option>
                <option value="SOLVED">Solved ({stats.totalSolved})</option>
                <option value="NEEDS_REVISION">Needs Revision ({stats.needsRevision})</option>
                <option value="REVISED">Revised ({stats.totalRevised})</option>
                <option value="WITH_NOTES">With Notes ({stats.totalWithNotes})</option>
              </select>

              <select
                value={filterTopic}
                onChange={(e) => setFilterTopic(e.target.value)}
                className="bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-zinc-300 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="ALL">All Topics ({stats.activeTopics.length})</option>
                {stats.activeTopics.map((t) => {
                  const counts = stats.topicCounts[t];
                  return (
                    <option key={t} value={t}>
                      {t} ({counts.solved}/{counts.total})
                    </option>
                  );
                })}
              </select>

              <button
                type="button"
                onClick={handleToggleAll}
                className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-xs text-zinc-300 hover:text-white transition whitespace-nowrap cursor-pointer"
              >
                {allExpanded ? 'Collapse All' : 'Expand All'}
              </button>
            </div>

            {hasActiveFilters && (
              <div className="flex items-center justify-between text-[11px] text-zinc-400">
                <span>
                  Showing <span className="font-mono font-semibold text-zinc-200">{matchingCount}</span> of {stats.total} problems
                </span>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-indigo-400 hover:text-indigo-300 underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Topic Groups (Collapsed All By Default) */}
      {filteredByTopic.length === 0 ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-10 text-center space-y-2">
          <p className="text-xs text-zinc-400">No {sheetTitle} questions match your current filters.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs text-indigo-400 hover:text-indigo-300 underline cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredByTopic.map(({ topic, index, items }) => {
            const counts = stats.topicCounts[topic];
            const isTopicComplete = counts.solved === counts.total;
            const expanded = isTopicExpanded(topic);
            const topicPct = Math.round((counts.solved / counts.total) * 100);

            return (
              <section
                key={topic}
                className={`bg-zinc-900 border rounded-xl transition-colors ${
                  isTopicComplete ? 'border-emerald-700/50' : 'border-zinc-800'
                }`}
              >
                {/* Topic Header */}
                <button
                  type="button"
                  onClick={() => handleToggleTopicCollapse(topic)}
                  className={`w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 bg-zinc-900 hover:bg-zinc-800/40 transition-colors cursor-pointer text-left ${
                    expanded ? 'rounded-t-xl' : 'rounded-xl'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {expanded ? (
                      <ChevronDown className="w-4 h-4 text-zinc-400 shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-zinc-400 shrink-0" />
                    )}
                    <span className="text-[11px] font-mono text-zinc-500 shrink-0">
                      {String(index).padStart(2, '0')}
                    </span>
                    <h3 className="text-sm font-semibold text-white truncate">{topic}</h3>
                    {isTopicComplete && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 shrink-0">
                        Completed
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                    {counts.revised > 0 && (
                      <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/25">
                        <RotateCw className="w-2.5 h-2.5" />
                        {counts.revised}/{counts.total} rev
                      </span>
                    )}
                    <div className="hidden sm:block w-24 h-1.5 bg-zinc-950 rounded-full overflow-hidden border border-zinc-800">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isTopicComplete ? 'bg-emerald-500' : 'bg-indigo-500'
                        }`}
                        style={{ width: `${topicPct}%` }}
                      />
                    </div>
                    <span
                      className={`text-xs font-mono font-semibold px-2 py-0.5 rounded-md border ${
                        isTopicComplete
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                          : 'bg-zinc-950 text-zinc-300 border-zinc-800'
                      }`}
                    >
                      {counts.solved} / {counts.total}
                    </span>
                  </div>
                </button>

                {/* Questions List */}
                {expanded && (
                  <div className="border-t border-zinc-800 bg-zinc-950/40 rounded-b-xl">
                    {/* Column Header Row */}
                    <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-2 border-b border-zinc-800/80 bg-zinc-950/70 text-[10px] uppercase tracking-wider font-semibold text-zinc-500">
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <span className="w-5 text-center shrink-0">Done</span>
                        <span className="w-8 shrink-0">#</span>
                        <span>Question</span>
                      </div>
                      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <span className="w-16 text-center">Difficulty</span>
                        {isDivisionMode && (
                          <span className="w-14 text-center hidden sm:inline">Approach</span>
                        )}
                        <span className="w-10 text-center">Notes</span>
                        <span className="w-14 text-center">Revised</span>
                      </div>
                    </div>

                    <div className="divide-y divide-zinc-800/70">
                      {items.map((problem, rowIdx) => {
                        const rowKey = problem.rowKey ?? problem.id;
                        const state = progressMap[problem.id];
                        const isSolved = Boolean(state?.solved);
                        const isRevised = Boolean(state?.revised);
                        const savedNote = state?.note?.trim() || '';
                        const hasNote = Boolean(savedNote);
                        const isEditingNote = editingNoteId === rowKey;
                        const isLastRow = rowIdx === items.length - 1;
                        const prevSubtopic = rowIdx > 0 ? items[rowIdx - 1].subtopic : undefined;
                        const showSubtopicHeader =
                          Boolean(problem.subtopic) && problem.subtopic !== prevSubtopic;
                        const subCounts = problem.subtopic
                          ? stats.subtopicCounts[`${problem.topic}::${problem.subtopic}`]
                          : undefined;
                        const itemUrl = problem.url ?? getLeetCodeUrl(problem.slug);
                        const displayDiff = getDisplayDifficulty(problem, isDivisionMode);

                        return (
                          <div
                            key={rowKey}
                            className={`${isLastRow && !isEditingNote ? 'rounded-b-xl' : ''}`}
                          >
                            {showSubtopicHeader && (
                              <div className="px-4 sm:px-5 py-1.5 bg-zinc-900/80 border-b border-zinc-800/70 text-[11px] font-semibold text-indigo-300/90 flex items-center justify-between gap-2">
                                <span className="flex items-center gap-2">
                                  {isDivisionMode && problem.division && (
                                    <span
                                      className={`w-2 h-2 rounded-full ${DIVISION_DOT_CLASSES[problem.division]}`}
                                    />
                                  )}
                                  <span
                                    className={
                                      isDivisionMode && problem.division
                                        ? DIVISION_TEXT_CLASSES[problem.division]
                                        : ''
                                    }
                                  >
                                    {problem.subtopic}
                                  </span>
                                </span>
                                {isDivisionMode && subCounts && (
                                  <span className="font-mono text-[10px] text-zinc-400">
                                    {subCounts.solved} / {subCounts.total}
                                  </span>
                                )}
                              </div>
                            )}
                            <div
                              className={`flex items-center justify-between gap-3 px-4 sm:px-5 py-2.5 transition-colors ${
                                isSolved
                                  ? 'bg-emerald-950/15 hover:bg-emerald-950/25'
                                  : 'hover:bg-zinc-900/70'
                              } ${isLastRow && !isEditingNote ? 'rounded-b-xl' : ''}`}
                            >
                              {/* Front: Solved Checkbox + # + Title (opens LeetCode / TUF) */}
                              <div className="flex items-center gap-3 min-w-0 flex-1">
                                <label
                                  className="flex items-center justify-center w-5 h-5 cursor-pointer shrink-0"
                                  title={isSolved ? 'Mark as unsolved' : 'Mark as solved'}
                                >
                                  <input
                                    type="checkbox"
                                    checked={isSolved}
                                    onChange={() => onToggleSolved(problem)}
                                    className="sr-only"
                                    aria-label={`Mark ${problem.title} as solved`}
                                  />
                                  <span
                                    className={`w-4.5 h-4.5 rounded border flex items-center justify-center transition-all ${
                                      isSolved
                                        ? 'bg-emerald-500 border-emerald-500 text-zinc-950'
                                        : 'bg-zinc-950 border-zinc-600 hover:border-emerald-400'
                                    }`}
                                  >
                                    {isSolved && <Check className="w-3 h-3 stroke-[3]" />}
                                  </span>
                                </label>

                                <span className="text-[11px] font-mono text-zinc-500 w-8 shrink-0">
                                  {String(problem.number).padStart(3, '0')}
                                </span>

                                <a
                                  href={itemUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={`group/link text-xs sm:text-sm font-medium truncate transition-colors flex items-center gap-1.5 cursor-pointer ${
                                    isSolved
                                      ? 'text-zinc-400 line-through decoration-zinc-600 hover:text-zinc-200'
                                      : 'text-zinc-100 hover:text-indigo-300'
                                  }`}
                                  title={`Open ${problem.title}`}
                                >
                                  <span className="truncate">{problem.title}</span>
                                  {problem.lcNumber !== undefined && (
                                    <span className="text-[10px] font-mono text-zinc-600 shrink-0 hidden md:inline">
                                      #{problem.lcNumber}
                                    </span>
                                  )}
                                  <ExternalLink className="w-3 h-3 opacity-0 group-hover/link:opacity-100 text-indigo-400 transition-opacity shrink-0" />
                                </a>

                                {problem.isLearning && (
                                  <span
                                    className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 shrink-0"
                                    title="Concept / Theory lesson"
                                  >
                                    Theory
                                  </span>
                                )}

                                {problem.isPremium && (
                                  <span
                                    className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-amber-500/10 text-amber-300/90 border border-amber-500/20 shrink-0"
                                    title="LeetCode Premium problem"
                                  >
                                    <Lock className="w-2.5 h-2.5" />
                                    <span className="hidden sm:inline">Premium</span>
                                  </span>
                                )}

                                {problem.videoUrl && (
                                  <a
                                    href={problem.videoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center w-6 h-6 rounded-md text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 transition shrink-0"
                                    title="Watch walkthrough video"
                                    aria-label={`Watch walkthrough video for ${problem.title}`}
                                  >
                                    <PlayCircle className="w-3.5 h-3.5" />
                                  </a>
                                )}
                              </div>

                              {/* End: Difficulty + Optional Approach + Notes + Revision Checkbox */}
                              <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                                {displayDiff ? (
                                  <span
                                    className={`px-2 py-0.5 rounded text-[10px] font-semibold border w-16 text-center whitespace-nowrap ${
                                      DIFFICULTY_STYLES[displayDiff]
                                    }`}
                                    title={
                                      isDivisionMode
                                        ? `LeetCode difficulty: ${displayDiff}`
                                        : undefined
                                    }
                                  >
                                    {displayDiff}
                                  </span>
                                ) : (
                                  <span
                                    className="w-16 text-center text-xs text-zinc-600"
                                    title="Not a LeetCode problem"
                                  >
                                    –
                                  </span>
                                )}

                                {isDivisionMode && (
                                  <div className="w-14 hidden sm:flex items-center justify-center">
                                    {problem.approachUrl ? (
                                      <a
                                        href={problem.approachUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-7 h-7 flex items-center justify-center rounded-lg border border-transparent text-zinc-400 hover:text-indigo-300 hover:bg-indigo-500/10 hover:border-indigo-500/25 transition"
                                        title={`Read approach for ${problem.title}`}
                                        aria-label={`Read approach for ${problem.title}`}
                                      >
                                        <BookOpen className="w-3.5 h-3.5" />
                                      </a>
                                    ) : (
                                      <span className="text-zinc-600 text-xs">–</span>
                                    )}
                                  </div>
                                )}

                                {/* Notes Column */}
                                <div className="relative w-10 flex items-center justify-center group/note">
                                  <button
                                    type="button"
                                    onClick={() => handleOpenNoteEditor(problem)}
                                    className={`relative w-7 h-7 flex items-center justify-center rounded-lg border transition cursor-pointer ${
                                      isEditingNote
                                        ? 'bg-indigo-500/20 border-indigo-500/60 text-indigo-300'
                                        : hasNote
                                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20'
                                        : 'border-transparent text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800/70'
                                    }`}
                                    aria-label={
                                      hasNote
                                        ? `View or edit note for ${problem.title}`
                                        : `Add note for ${problem.title}`
                                    }
                                  >
                                    <FileText className="w-3.5 h-3.5" />
                                    {hasNote && (
                                      <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-amber-400" />
                                    )}
                                  </button>

                                  {/* Hover Note Preview Tooltip */}
                                  {!isEditingNote && (
                                    <div className="pointer-events-none hidden group-hover/note:block z-30 absolute bottom-full right-0 mb-2 w-64 sm:w-72 p-3 rounded-xl bg-zinc-950 border border-zinc-700 shadow-2xl text-left">
                                      <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-zinc-800">
                                        <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-1">
                                          <FileText className="w-3 h-3 text-amber-400" />
                                          <span>Note</span>
                                        </span>
                                        <span className="text-[10px] text-zinc-500">Click to edit</span>
                                      </div>
                                      {hasNote ? (
                                        <p className="text-xs text-zinc-200 whitespace-pre-wrap break-words leading-relaxed max-h-40 overflow-hidden">
                                          {savedNote}
                                        </p>
                                      ) : (
                                        <p className="text-[11px] text-zinc-500 italic">
                                          No note saved yet. Click to add a note.
                                        </p>
                                      )}
                                    </div>
                                  )}
                                </div>

                                {/* Last Checkbox: Revision Done */}
                                <label
                                  className="w-14 flex items-center justify-center cursor-pointer shrink-0"
                                  title={
                                    isRevised
                                      ? 'Revision done (click to unmark)'
                                      : 'Mark revision done'
                                  }
                                >
                                  <input
                                    type="checkbox"
                                    checked={isRevised}
                                    onChange={() => onToggleRevised(problem)}
                                    className="sr-only"
                                    aria-label={`Mark ${problem.title} revision done`}
                                  />
                                  <span
                                    className={`w-4.5 h-4.5 rounded border flex items-center justify-center transition-all ${
                                      isRevised
                                        ? 'bg-indigo-500 border-indigo-500 text-white'
                                        : 'bg-zinc-950 border-zinc-600 hover:border-indigo-400'
                                    }`}
                                  >
                                    {isRevised && <Check className="w-3 h-3 stroke-[3]" />}
                                  </span>
                                </label>
                              </div>
                            </div>

                            {/* Inline Editable Note Box on Click */}
                            {isEditingNote && (
                              <div
                                className={`px-4 sm:px-5 py-3 bg-zinc-950/95 border-t border-zinc-800/80 space-y-2.5 ${
                                  isLastRow ? 'rounded-b-xl' : ''
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2 text-[11px]">
                                  <span className="font-medium text-zinc-300 flex items-center gap-1.5">
                                    <FileText className="w-3.5 h-3.5 text-amber-400" />
                                    <span>Note for {problem.title}</span>
                                  </span>
                                  <span className="text-[10px] text-zinc-500 hidden sm:inline">
                                    Ctrl/Cmd + Enter to save • Esc to close
                                  </span>
                                </div>

                                <textarea
                                  rows={3}
                                  autoFocus
                                  value={noteDraft}
                                  onChange={(e) => setNoteDraft(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Escape') {
                                      setEditingNoteId(null);
                                      setNoteDraft('');
                                    } else if (
                                      (e.ctrlKey || e.metaKey) &&
                                      e.key === 'Enter'
                                    ) {
                                      e.preventDefault();
                                      handleSaveNoteDraft(problem);
                                    }
                                  }}
                                  placeholder="Write key pattern, intuition, time/space complexity, or edge cases to remember..."
                                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-indigo-500 resize-y"
                                />

                                <div className="flex items-center justify-between gap-2">
                                  <div>
                                    {hasNote && (
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteNote(problem)}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 transition cursor-pointer"
                                      >
                                        <Trash2 className="w-3 h-3" />
                                        <span>Delete Note</span>
                                      </button>
                                    )}
                                  </div>

                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingNoteId(null);
                                        setNoteDraft('');
                                      }}
                                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 transition cursor-pointer"
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleSaveNoteDraft(problem)}
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 transition cursor-pointer"
                                    >
                                      <Save className="w-3 h-3" />
                                      <span>Save Note</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
