'use client';

import React, { useMemo, useState } from 'react';
import { ListChecks } from 'lucide-react';
import {
  NEETCODE_150_PROBLEMS,
  NEETCODE_250_PROBLEMS,
  NEETCODE_TOPICS,
  NeetCodeProblem,
} from '@/lib/neetcode-data';
import { STRIVER_A2Z_PROBLEMS, STRIVER_A2Z_TOPICS } from '@/lib/striver-a2z-data';
import { NeetCodeProgressMap } from '@/lib/types';
import { NeetCodeSheetView } from './NeetCodeSheetView';

export type DsaSheetId = 'neetcode150' | 'neetcode250' | 'striver_a2z';

interface DsaSheetConfig {
  id: DsaSheetId;
  label: string;
  problems: NeetCodeProblem[];
  topics: readonly string[];
}

const DSA_SHEETS: DsaSheetConfig[] = [
  {
    id: 'neetcode150',
    label: 'NeetCode 150',
    problems: NEETCODE_150_PROBLEMS,
    topics: NEETCODE_TOPICS,
  },
  {
    id: 'neetcode250',
    label: 'NeetCode 250',
    problems: NEETCODE_250_PROBLEMS,
    topics: NEETCODE_TOPICS,
  },
  {
    id: 'striver_a2z',
    label: "Striver's A2Z DSA",
    problems: STRIVER_A2Z_PROBLEMS,
    topics: STRIVER_A2Z_TOPICS,
  },
];

interface DsaViewProps {
  neetCodeProgress: NeetCodeProgressMap;
  onToggleNeetCodeSolved: (problem: NeetCodeProblem) => void;
  onToggleNeetCodeRevised: (problem: NeetCodeProblem) => void;
  onSaveNeetCodeNote: (problem: NeetCodeProblem, note: string) => void;
}

export function DsaView({
  neetCodeProgress,
  onToggleNeetCodeSolved,
  onToggleNeetCodeRevised,
  onSaveNeetCodeNote,
}: DsaViewProps) {
  const [activeSheet, setActiveSheet] = useState<DsaSheetId>('neetcode150');

  const solvedCounts = useMemo(() => {
    const counts: Record<DsaSheetId, number> = {
      neetcode150: 0,
      neetcode250: 0,
      striver_a2z: 0,
    };
    for (const sheet of DSA_SHEETS) {
      counts[sheet.id] = sheet.problems.filter((p) =>
        Boolean(neetCodeProgress[p.id]?.solved)
      ).length;
    }
    return counts;
  }, [neetCodeProgress]);

  const currentSheet =
    DSA_SHEETS.find((sheet) => sheet.id === activeSheet) ?? DSA_SHEETS[0];

  return (
    <div className="space-y-6">
      {/* DSA Sheet Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {DSA_SHEETS.map((sheet) => {
            const isActive = activeSheet === sheet.id;
            const solvedCount = solvedCounts[sheet.id];

            return (
              <button
                key={sheet.id}
                type="button"
                onClick={() => setActiveSheet(sheet.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
                }`}
              >
                <ListChecks className="w-4 h-4" />
                <span>{sheet.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono border ${
                    isActive
                      ? 'bg-indigo-500/20 text-indigo-100 border-indigo-400/30'
                      : 'bg-zinc-800 text-zinc-300 border-zinc-700'
                  }`}
                >
                  {solvedCount}/{sheet.problems.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <NeetCodeSheetView
        key={currentSheet.id}
        sheetTitle={currentSheet.label}
        problems={currentSheet.problems}
        topics={currentSheet.topics}
        progressMap={neetCodeProgress}
        onToggleSolved={onToggleNeetCodeSolved}
        onToggleRevised={onToggleNeetCodeRevised}
        onSaveNote={onSaveNeetCodeNote}
      />
    </div>
  );
}
