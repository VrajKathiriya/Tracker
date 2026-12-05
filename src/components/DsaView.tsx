'use client';

import React, { useMemo, useState } from 'react';
import { ListChecks } from 'lucide-react';
import { NEETCODE_150_PROBLEMS, NeetCodeProblem } from '@/lib/neetcode-data';
import { NeetCodeProgressMap } from '@/lib/types';
import { NeetCode150View } from './NeetCode150View';

export type DsaSheetId = 'neetcode150';

interface DsaSheetConfig {
  id: DsaSheetId;
  label: string;
  totalCount: number;
}

const DSA_SHEETS: DsaSheetConfig[] = [
  {
    id: 'neetcode150',
    label: 'NeetCode 150',
    totalCount: NEETCODE_150_PROBLEMS.length,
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

  const neetCodeSolvedCount = useMemo(
    () => NEETCODE_150_PROBLEMS.filter((p) => Boolean(neetCodeProgress[p.id]?.solved)).length,
    [neetCodeProgress]
  );

  return (
    <div className="space-y-6">
      {/* DSA Sheet Switcher Bar (extensible for adding future sheets) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {DSA_SHEETS.map((sheet) => {
            const isActive = activeSheet === sheet.id;
            const solvedCount = sheet.id === 'neetcode150' ? neetCodeSolvedCount : 0;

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
                  {solvedCount}/{sheet.totalCount}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {activeSheet === 'neetcode150' && (
        <NeetCode150View
          progressMap={neetCodeProgress}
          onToggleSolved={onToggleNeetCodeSolved}
          onToggleRevised={onToggleNeetCodeRevised}
          onSaveNote={onSaveNeetCodeNote}
        />
      )}
    </div>
  );
}
