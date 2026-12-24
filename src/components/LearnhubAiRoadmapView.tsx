'use client';

import React, { useState } from 'react';
import {
  ExternalLink,
  Search,
  Clock,
  Compass,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ListOrdered,
  CheckCircle2,
  Sparkles,
  AlertTriangle,
  BookOpen,
} from 'lucide-react';
import {
  LEARNHUB_AI_TRACK_URL,
  LEARNHUB_AI_ROADMAP_META,
  LEARNHUB_AI_ROADMAP_STEPS,
  LEARNHUB_SKIP_LIST,
  DEFAULT_COMPLETED_STEP_IDS,
  RoadmapChangeType,
} from '@/lib/learnhub-ai-roadmap-data';
import { getSubmenuTabClass } from '@/lib/ui-styles';

type ChangeFilter = 'all' | 'new' | 'upgrade' | 'keep';

const STORAGE_KEY = 'learnhub_ai_roadmap_completed_v1';

function readInitialCompleted(): string[] {
  if (typeof window === 'undefined') return DEFAULT_COMPLETED_STEP_IDS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_COMPLETED_STEP_IDS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_COMPLETED_STEP_IDS;
  } catch {
    return DEFAULT_COMPLETED_STEP_IDS;
  }
}

export function LearnhubAiRoadmapView() {
  const [completedIds, setCompletedIds] = useState<string[]>(readInitialCompleted);
  const [selectedPhase, setSelectedPhase] = useState<number | 'all'>('all');
  const [changeFilter, setChangeFilter] = useState<ChangeFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showMilestones, setShowMilestones] = useState(true);
  const [showSkipList, setShowSkipList] = useState(true);

  const toggleCompleted = (stepId: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(stepId)
        ? prev.filter((id) => id !== stepId)
        : [...prev, stepId];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const orderedSteps = [...LEARNHUB_AI_ROADMAP_STEPS].sort(
    (a, b) => a.stepNumber - b.stepNumber
  );
  const completedSet = new Set(completedIds);
  const firstUncompletedStep = orderedSteps.find((s) => !completedSet.has(s.id));
  const inProgressStepId = firstUncompletedStep?.id ?? null;

  const completedCount = orderedSteps.filter((s) => completedSet.has(s.id)).length;
  const remainingCount = orderedSteps.length - completedCount;
  const newCount = orderedSteps.filter((s) => s.changeType === 'new').length;
  const upgradeCount = orderedSteps.filter(
    (s) => s.changeType === 'upgrade' || s.changeType === 'keep_upgrade'
  ).length;
  const keepCount = orderedSteps.filter((s) => s.changeType === 'keep').length;

  const phaseFilters: { id: number | 'all'; label: string }[] = [
    { id: 'all', label: `All Steps (1–${orderedSteps.length})` },
    { id: 1, label: 'Phase 1: FastAPI, APIs & RAG (1–5)' },
    { id: 2, label: 'Phase 2: Agents & MCP (6–8)' },
    { id: 3, label: 'Phase 3: Evals, Security & Scale (9–10)' },
  ];

  const changeFilters: { id: ChangeFilter; label: string }[] = [
    { id: 'all', label: 'All Changes' },
    { id: 'new', label: `New (${newCount})` },
    { id: 'upgrade', label: `Upgraded (${upgradeCount})` },
    { id: 'keep', label: `Kept as-is (${keepCount})` },
  ];

  const filteredSteps = orderedSteps.filter((step) => {
    const matchesPhase = selectedPhase === 'all' || step.phaseNumber === selectedPhase;
    const matchesChange =
      changeFilter === 'all' ||
      (changeFilter === 'upgrade'
        ? step.changeType === 'upgrade' || step.changeType === 'keep_upgrade'
        : step.changeType === changeFilter);
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      step.title.toLowerCase().includes(q) ||
      step.description.toLowerCase().includes(q) ||
      step.primaryCourseName.toLowerCase().includes(q) ||
      step.vsOldRoadmap.toLowerCase().includes(q) ||
      step.tags.some((t) => t.toLowerCase().includes(q)) ||
      step.moduleLinks.some((m) => m.label.toLowerCase().includes(q));
    return matchesPhase && matchesChange && matchesQuery;
  });

  const uniquePhases = Array.from(new Set(filteredSteps.map((s) => s.phaseNumber))).sort();
  const phaseGroups = uniquePhases.map((phaseNumber) => {
    const items = filteredSteps.filter((s) => s.phaseNumber === phaseNumber);
    return { phaseNumber, phaseLabel: items[0].phaseLabel, items };
  });

  const getChangeBadgeClass = (changeType: RoadmapChangeType) => {
    switch (changeType) {
      case 'new':
        return 'bg-zinc-800 text-zinc-200 border-zinc-700';
      case 'upgrade':
        return 'bg-purple-500/10 text-purple-300 border-purple-500/25';
      case 'keep_upgrade':
        return 'bg-indigo-500/10 text-indigo-300 border-indigo-500/25';
      default:
        return 'bg-zinc-800/80 text-zinc-400 border-zinc-700/80';
    }
  };

  const getVerdictClass = (verdict: string) => {
    switch (verdict) {
      case 'Skip':
        return 'bg-rose-500/10 text-rose-300 border-rose-500/25';
      case 'Defer':
        return 'bg-amber-500/10 text-amber-300 border-amber-500/25';
      case 'Already Done':
        return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25';
      default:
        return 'bg-indigo-500/10 text-indigo-300 border-indigo-500/25';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Summary Card */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/25 shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-semibold text-white">
                  {LEARNHUB_AI_ROADMAP_META.title}
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700">
                  Separate v2 Roadmap
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                {LEARNHUB_AI_ROADMAP_META.subtitle} • {LEARNHUB_AI_ROADMAP_META.targetHours} Total Track Hours
              </p>
              <p className="text-[11px] text-zinc-500 mt-1">
                {LEARNHUB_AI_ROADMAP_META.sourceNote}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto shrink-0">
            <a
              href={LEARNHUB_AI_TRACK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer"
            >
              <span>Open Full Learnhub Track</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <button
              type="button"
              onClick={() => setShowMilestones(!showMilestones)}
              className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white px-2.5 py-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-800 transition cursor-pointer"
            >
              <span>{showMilestones ? 'Hide Milestones' : 'Show Milestones'}</span>
              {showMilestones ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Stat Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-1">
          <div className="p-2.5 rounded-lg bg-zinc-950/70 border border-zinc-800/80">
            <div className="text-[10px] uppercase tracking-wider text-zinc-500 font-medium">Scope</div>
            <div className="text-sm font-bold font-mono text-white mt-0.5">428 / 2,807</div>
          </div>
          <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-800/35">
            <div className="text-[10px] uppercase tracking-wider text-emerald-400/80 font-medium">Completed</div>
            <div className="text-sm font-bold font-mono text-emerald-300 mt-0.5">
              {completedCount} / {orderedSteps.length}
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-orange-950/20 border border-orange-800/40">
            <div className="text-[10px] uppercase tracking-wider text-orange-400/90 font-medium">In Progress</div>
            <div className="text-sm font-bold font-mono text-orange-300 mt-0.5 truncate">
              {firstUncompletedStep
                ? `Step ${String(firstUncompletedStep.stepNumber).padStart(2, '0')}`
                : 'All Done'}
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-zinc-950/70 border border-zinc-800/80">
            <div className="text-[10px] uppercase tracking-wider text-zinc-400 font-medium">Remaining</div>
            <div className="text-sm font-bold font-mono text-zinc-200 mt-0.5">
              {remainingCount} Steps
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-zinc-950/70 border border-zinc-800/80 col-span-2 sm:col-span-1">
            <div className="text-[10px] uppercase tracking-wider text-zinc-400 font-medium">Checkboxes</div>
            <div className="text-[11px] font-medium text-zinc-300 mt-1">
              Saved in this browser
            </div>
          </div>
        </div>

        {/* Phase Milestones */}
        {showMilestones && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-zinc-800/80">
            {LEARNHUB_AI_ROADMAP_META.milestones.map((m, idx) => (
              <div
                key={idx}
                className="p-3 bg-zinc-950/70 border border-zinc-800/70 rounded-xl space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-indigo-400">{m.monthRange}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono">
                    {m.hoursPerWeek}
                  </span>
                </div>
                <div className="text-xs font-semibold text-zinc-200">{m.target}</div>
                <ul className="space-y-1.5 text-[11px] text-zinc-400 list-disc list-inside leading-relaxed">
                  {m.goals.map((g, gIdx) => (
                    <li key={gIdx}>{g}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Horizontal Step Sequence Bar */}
      <div className="bg-zinc-900/70 border border-zinc-800 rounded-xl p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <ListOrdered className="w-4 h-4 text-emerald-400" />
            <span>Your SDE-First AI Sequence (Check Off Steps as You Finish)</span>
          </div>
          <span className="text-[11px] text-zinc-400 font-mono">
            {LEARNHUB_AI_ROADMAP_META.trackStats}
          </span>
        </div>

        <p className="text-xs text-zinc-400 leading-relaxed">
          Green = completed, <strong className="text-orange-300">orange = current step in progress</strong> (automatically moves to the next unchecked step). Focus stays on <strong className="text-zinc-200">DSA, HLD &amp; LLD</strong> — these 10 steps give you two strong, defensible resume projects without drowning in deep ML.
        </p>

        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 text-xs font-mono"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {orderedSteps.map((step, i) => {
            const isCompleted = completedSet.has(step.id);
            const isInProgress = step.id === inProgressStepId;

            return (
              <React.Fragment key={step.id}>
                <button
                  type="button"
                  onClick={() => setSelectedPhase(step.phaseNumber)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition whitespace-nowrap cursor-pointer shrink-0 ${
                    isCompleted
                      ? 'bg-emerald-950/50 border-emerald-600/50 text-emerald-300'
                      : isInProgress
                        ? 'bg-orange-950/55 border-orange-500/65 text-orange-200 font-semibold'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700 hover:text-white'
                  }`}
                  title={`${step.title}`}
                >
                  <span className="text-[10px] px-1 rounded bg-zinc-900/70">
                    #{String(step.stepNumber).padStart(2, '0')}
                  </span>
                  {isCompleted && <CheckCircle2 className="w-3 h-3 shrink-0" />}
                  <span className="truncate max-w-[140px] text-[11px]">{step.title}</span>
                </button>
                {i < orderedSteps.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Filters & Search */}
      <div className="space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {phaseFilters.map((tab) => (
              <button
                key={String(tab.id)}
                type="button"
                onClick={() => setSelectedPhase(tab.id)}
                className={getSubmenuTabClass(selectedPhase === tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search steps, modules, topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {changeFilters.map((f) => {
            const active = changeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setChangeFilter(f.id)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition cursor-pointer ${
                  active
                    ? 'bg-indigo-500/15 text-indigo-200 border-indigo-500/35'
                    : 'bg-zinc-950/60 text-zinc-400 border-zinc-800 hover:text-zinc-200 hover:border-zinc-700'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Phase-Grouped Step Cards */}
      <div className="space-y-8">
        {phaseGroups.map((group) => (
          <div key={group.phaseNumber} className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                  PHASE {group.phaseNumber}
                </span>
                <h3 className="text-sm font-semibold text-white">{group.phaseLabel}</h3>
              </div>
              <span className="text-xs text-zinc-500 font-mono">
                {group.items.length} {group.items.length === 1 ? 'Step' : 'Steps'}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {group.items.map((step) => {
                const isCompleted = completedSet.has(step.id);
                const isInProgress = step.id === inProgressStepId;

                const cardBorderClass = isCompleted
                  ? 'border-emerald-500/40 bg-gradient-to-br from-emerald-950/15 to-zinc-900/90 hover:border-emerald-500/60'
                  : isInProgress
                    ? 'border-orange-500/60 bg-gradient-to-br from-orange-950/20 to-zinc-900/90 hover:border-orange-500/80'
                    : 'border-zinc-800 bg-zinc-900/90 hover:border-zinc-700';

                const statusBadgeClass = isCompleted
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                  : isInProgress
                    ? 'bg-orange-500/15 text-orange-300 border-orange-500/40'
                    : 'bg-zinc-800 text-zinc-300 border-zinc-700';

                const statusLabel = isCompleted
                  ? 'COMPLETED'
                  : isInProgress
                    ? 'IN PROGRESS'
                    : 'UP NEXT';

                return (
                  <div
                    key={step.id}
                    className={`border rounded-xl p-5 flex flex-col justify-between transition space-y-4 ${cardBorderClass}`}
                  >
                    <div className="space-y-3">
                      {/* Checkbox + Status Badges + Timing */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <label
                            className="inline-flex items-center gap-2 cursor-pointer select-none"
                            title={isCompleted ? 'Mark as incomplete' : 'Mark step as complete'}
                          >
                            <input
                              type="checkbox"
                              checked={isCompleted}
                              onChange={() => toggleCompleted(step.id)}
                              className="h-4 w-4 rounded border-zinc-600 bg-zinc-950 accent-emerald-500 cursor-pointer"
                            />
                            <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${statusBadgeClass}`}>
                              STEP {String(step.stepNumber).padStart(2, '0')} • {statusLabel}
                            </span>
                          </label>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${getChangeBadgeClass(step.changeType)}`}>
                            {step.changeLabel}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-400">
                          <Clock className="w-3 h-3 text-zinc-500" />
                          <span>{step.timing}</span>
                        </div>
                      </div>

                      {/* Title & Course Scope */}
                      <div>
                        <h4 className="text-base font-semibold text-white leading-snug">
                          {step.title}
                        </h4>
                        <div className="text-xs text-indigo-400 mt-0.5">
                          {step.primaryCourseName}{' '}
                          <span className="text-zinc-500">• {step.lessonScope}</span>
                        </div>
                      </div>

                      {/* Diff vs Old Roadmap */}
                      <div className="p-2.5 rounded-lg bg-zinc-950/90 border border-zinc-800 text-[11px] leading-relaxed text-zinc-300">
                        <span className="font-semibold text-zinc-200">vs Original 10-Step: </span>
                        {step.vsOldRoadmap}
                      </div>

                      {/* Sequence Callout */}
                      <div
                        className={`p-2.5 rounded-lg text-xs leading-relaxed border ${
                          isCompleted
                            ? 'bg-emerald-950/35 border-emerald-800/40 text-emerald-200'
                            : isInProgress
                              ? 'bg-orange-950/35 border-orange-800/45 text-orange-200'
                              : 'bg-zinc-950/70 border-zinc-800 text-zinc-300'
                        }`}
                      >
                        {step.orderAdvice}
                      </div>

                      {/* Description */}
                      <p className="text-xs text-zinc-300 leading-relaxed">{step.description}</p>

                      {/* Cherry-Picked Learnhub Module Links */}
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                          <Compass className="w-3 h-3 text-indigo-400" />
                          <span>Direct Learnhub Module Links</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {step.moduleLinks.map((mod) => (
                            <a
                              key={mod.url}
                              href={mod.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] bg-zinc-950 border border-zinc-800 text-zinc-200 hover:border-indigo-500/50 hover:text-indigo-200 transition"
                            >
                              <span>{mod.label}</span>
                              {mod.tag && (
                                <span className="text-[9px] px-1 py-0.2 rounded bg-zinc-800/90 text-zinc-400 font-mono">
                                  {mod.tag}
                                </span>
                              )}
                              <ExternalLink className="w-2.5 h-2.5 text-zinc-500" />
                            </a>
                          ))}
                        </div>
                      </div>

                      {/* Companion External Resource */}
                      {step.companionExternal && (
                        <a
                          href={step.companionExternal.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-start justify-between gap-2 p-2.5 rounded-lg bg-zinc-950/70 border border-zinc-800/80 hover:border-indigo-500/45 transition group"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                              <span className="inline-flex items-center gap-1 font-semibold text-indigo-300">
                                <BookOpen className="w-3 h-3" /> Keep Alongside
                              </span>
                              <span className="text-zinc-500">• {step.companionExternal.provider}</span>
                            </div>
                            <div className="text-xs font-medium text-zinc-200 group-hover:text-white mt-0.5 truncate">
                              {step.companionExternal.title}
                            </div>
                            <div className="text-[11px] text-zinc-400 mt-0.5">
                              {step.companionExternal.note}
                            </div>
                          </div>
                          <ExternalLink className="w-3 h-3 text-zinc-500 group-hover:text-indigo-400 shrink-0 mt-1" />
                        </a>
                      )}

                      {/* Before / Next */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] bg-zinc-950/80 border border-zinc-800/80 rounded-lg p-2.5">
                        <div>
                          <span className="text-zinc-500 font-medium block text-[10px] uppercase tracking-wider">
                            Before this:
                          </span>
                          <span className="text-zinc-300 font-medium">{step.prerequisite}</span>
                        </div>
                        <div>
                          <span className="text-zinc-500 font-medium block text-[10px] uppercase tracking-wider">
                            Next step:
                          </span>
                          <span className="text-emerald-400 font-medium">{step.nextStep}</span>
                        </div>
                      </div>

                      {/* Why It Matters */}
                      <div className="p-2.5 bg-zinc-950/90 border border-zinc-800/80 rounded-lg text-[11px] text-zinc-400 leading-relaxed">
                        <span className="font-semibold text-zinc-300 block mb-0.5">
                          Why it matters for SDE resume projects:
                        </span>
                        {step.whyItMatters}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1">
                        {step.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] text-zinc-500 bg-zinc-950 px-1.5 py-0.5 rounded border border-zinc-800/80"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>

                      <a
                        href={step.primaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white transition shrink-0 cursor-pointer ${
                          isCompleted
                            ? 'bg-emerald-600 hover:bg-emerald-500'
                            : isInProgress
                              ? 'bg-orange-600 hover:bg-orange-500'
                              : 'bg-indigo-600 hover:bg-indigo-500'
                        }`}
                      >
                        <span>Open on Learnhub</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {filteredSteps.length === 0 && (
        <div className="text-center py-12 text-zinc-500 text-xs bg-zinc-900/40 rounded-xl border border-zinc-800">
          No steps match your current filter/search. Reset to &quot;All Steps&quot; and &quot;All Changes&quot;.
        </div>
      )}

      {/* What to Skip / Defer Card */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                What to Skip or Defer (Keep Your Main Focus on SDE)
              </h3>
              <p className="text-xs text-zinc-400">
                Over-studying AI steals time from DSA, HLD &amp; LLD. Skip or defer these until post-offer.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowSkipList(!showSkipList)}
            className="flex items-center gap-1 text-xs text-zinc-400 hover:text-white px-2.5 py-1 rounded-lg bg-zinc-800/80 hover:bg-zinc-800 transition self-start sm:self-auto cursor-pointer"
          >
            <span>{showSkipList ? 'Hide Skip List' : 'Show Skip List'}</span>
            {showSkipList ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {showSkipList && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2 border-t border-zinc-800/80">
            {LEARNHUB_SKIP_LIST.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg bg-zinc-950/70 border border-zinc-800/80 hover:border-zinc-700 transition flex flex-col justify-between gap-2 group"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${getVerdictClass(item.verdict)}`}
                    >
                      {item.verdict}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">{item.size}</span>
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <h4 className="text-xs font-semibold text-zinc-200 group-hover:text-white">
                      {item.title}
                    </h4>
                    <ExternalLink className="w-3 h-3 text-zinc-600 group-hover:text-zinc-300 shrink-0" />
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed">{item.reason}</p>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
