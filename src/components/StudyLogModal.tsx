'use client';

import React, { useState } from 'react';
import { X, Check, Clock, Pencil } from 'lucide-react';
import { StudyCategory, StudySession } from '@/lib/types';
import { getSessionSeconds, saveStudySession, updateStudySession } from '@/lib/storage';

interface TrackOption {
  key: string;
  label: string;
  category: StudyCategory;
  blockNumber: 1 | 2 | 3 | 4 | null;
  defaultTitle: string;
}

const TRACK_OPTIONS: TrackOption[] = [
  {
    key: 'block-1',
    label: 'Block 1: DSA in Python',
    category: 'dsa',
    blockNumber: 1,
    defaultTitle: 'Block 1: DSA in Python',
  },
  {
    key: 'block-2',
    label: 'Block 2: System Design / LLD',
    category: 'system_design',
    blockNumber: 2,
    defaultTitle: 'Block 2: System Design / LLD',
  },
  {
    key: 'block-3',
    label: 'Block 3: Applied AI / Projects',
    category: 'applied_ai',
    blockNumber: 3,
    defaultTitle: 'Block 3: Applied AI / Projects',
  },
  {
    key: 'block-4',
    label: 'Block 4: Mistakes Log & Revision',
    category: 'revision',
    blockNumber: 4,
    defaultTitle: 'Block 4: Mistakes Log & Flashcards',
  },
  {
    key: 'core_cs',
    label: 'Core CS',
    category: 'core_cs',
    blockNumber: null,
    defaultTitle: 'Core CS Practice',
  },
  {
    key: 'mocks',
    label: 'Mocks',
    category: 'mocks',
    blockNumber: null,
    defaultTitle: 'Mock Interview',
  },
  {
    key: 'other',
    label: 'Other',
    category: 'other',
    blockNumber: null,
    defaultTitle: 'Study Session',
  },
];

const DURATION_PRESETS = [
  { label: '30m', hours: 0, minutes: 30 },
  { label: '45m', hours: 0, minutes: 45 },
  { label: '1h', hours: 1, minutes: 0 },
  { label: '1.5h', hours: 1, minutes: 30 },
  { label: '2h', hours: 2, minutes: 0 },
  { label: '3h', hours: 3, minutes: 0 },
];

function resolveInitialTrack(session: StudySession | null): TrackOption {
  if (!session) return TRACK_OPTIONS[0];
  if (session.block_number) {
    const byBlock = TRACK_OPTIONS.find((opt) => opt.blockNumber === session.block_number);
    if (byBlock) return byBlock;
  }
  return TRACK_OPTIONS.find((opt) => opt.category === session.category) ?? TRACK_OPTIONS[0];
}

function parseNonNegativeInt(value: string): number {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

interface StudyLogModalProps {
  mode: 'add' | 'edit';
  initialDate: string;
  session: StudySession | null;
  onClose: () => void;
  onSaved: (savedDate: string) => void;
}

/** Modal form for adding a manual study log or editing an existing session. */
export function StudyLogModal({
  mode,
  initialDate,
  session,
  onClose,
  onSaved,
}: StudyLogModalProps) {
  const initialTrack = resolveInitialTrack(session);
  const initialTotalSeconds = session ? getSessionSeconds(session) : 3600;

  const [formDate, setFormDate] = useState<string>(session?.session_date || initialDate);
  const [trackKey, setTrackKey] = useState<string>(initialTrack.key);
  const [hoursInput, setHoursInput] = useState<string>(String(Math.floor(initialTotalSeconds / 3600)));
  const [minutesInput, setMinutesInput] = useState<string>(String(Math.floor((initialTotalSeconds % 3600) / 60)));
  const [secondsInput, setSecondsInput] = useState<string>(String(initialTotalSeconds % 60));
  const [formTitle, setFormTitle] = useState<string>(session?.title || initialTrack.defaultTitle);
  const [formNotes, setFormNotes] = useState<string>(session?.notes || '');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const selectedTrack = TRACK_OPTIONS.find((opt) => opt.key === trackKey) ?? TRACK_OPTIONS[0];

  const totalSeconds =
    parseNonNegativeInt(hoursInput) * 3600 +
    parseNonNegativeInt(minutesInput) * 60 +
    parseNonNegativeInt(secondsInput);

  const previewH = Math.floor(totalSeconds / 3600);
  const previewM = Math.floor((totalSeconds % 3600) / 60);
  const previewS = totalSeconds % 60;

  const handleTrackChange = (nextKey: string) => {
    const prevTrack = selectedTrack;
    const nextTrack = TRACK_OPTIONS.find((opt) => opt.key === nextKey) ?? TRACK_OPTIONS[0];
    setTrackKey(nextKey);
    if (!formTitle.trim() || formTitle === prevTrack.defaultTitle) {
      setFormTitle(nextTrack.defaultTitle);
    }
  };

  const applyPreset = (hours: number, minutes: number) => {
    setHoursInput(String(hours));
    setMinutesInput(String(minutes));
    setSecondsInput('0');
    setErrorMsg('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formDate) {
      setErrorMsg('Please select a date.');
      return;
    }
    if (totalSeconds <= 0) {
      setErrorMsg('Duration must be greater than 0.');
      return;
    }

    setErrorMsg('');
    setIsSaving(true);

    const durationMinutes = Math.max(1, Math.round(totalSeconds / 60));
    const cleanedTitle = formTitle.trim() || selectedTrack.defaultTitle;
    const cleanedNotes = formNotes.trim() || undefined;

    try {
      if (mode === 'edit' && session) {
        await updateStudySession({
          ...session,
          session_date: formDate,
          category: selectedTrack.category,
          duration_minutes: durationMinutes,
          duration_seconds: totalSeconds,
          block_number: selectedTrack.blockNumber,
          title: cleanedTitle,
          notes: cleanedNotes,
        });
      } else {
        await saveStudySession({
          session_date: formDate,
          category: selectedTrack.category,
          duration_minutes: durationMinutes,
          duration_seconds: totalSeconds,
          block_number: selectedTrack.blockNumber ?? undefined,
          title: cleanedTitle,
          notes: cleanedNotes,
        });
      }
      onSaved(formDate);
    } catch (err) {
      console.error('Failed to save study session:', err);
      setErrorMsg('Could not save session. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="study-log-modal-title"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 border border-zinc-800 rounded-xl w-full max-w-md p-5 text-zinc-100 space-y-4 shadow-2xl"
      >
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
              {mode === 'edit' ? <Pencil className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
            </span>
            <div>
              <h3 id="study-log-modal-title" className="text-sm font-semibold text-white">
                {mode === 'edit' ? 'Edit Study Log' : 'Add Study Log'}
              </h3>
              <p className="text-[11px] text-zinc-400">
                {mode === 'edit'
                  ? 'Correct logged time, track, date, or notes.'
                  : 'Log a missed session for any date without starting the timer.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div>
            <label className="block text-zinc-300 font-medium mb-1">Date</label>
            <input
              type="date"
              value={formDate}
              onChange={(e) => setFormDate(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-2 text-xs text-zinc-200 focus:outline-none focus:border-zinc-600"
              required
            />
          </div>

          <div>
            <label className="block text-zinc-300 font-medium mb-1">Block / Category</label>
            <select
              value={trackKey}
              onChange={(e) => handleTrackChange(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-2 text-xs text-zinc-200 focus:outline-none focus:border-zinc-600"
            >
              {TRACK_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <label className="text-zinc-300 font-medium">Duration</label>
            <span className="text-[11px] font-mono text-emerald-400">
              {previewH}h {previewM}m {previewS}s
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <span className="block text-[10px] text-zinc-500 mb-1">Hours</span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={hoursInput}
                onChange={(e) => {
                  setHoursInput(e.target.value);
                  setErrorMsg('');
                }}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-2 text-xs font-mono text-zinc-100 focus:outline-none focus:border-zinc-600"
              />
            </div>
            <div>
              <span className="block text-[10px] text-zinc-500 mb-1">Minutes</span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={minutesInput}
                onChange={(e) => {
                  setMinutesInput(e.target.value);
                  setErrorMsg('');
                }}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-2 text-xs font-mono text-zinc-100 focus:outline-none focus:border-zinc-600"
              />
            </div>
            <div>
              <span className="block text-[10px] text-zinc-500 mb-1">Seconds</span>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                value={secondsInput}
                onChange={(e) => {
                  setSecondsInput(e.target.value);
                  setErrorMsg('');
                }}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-2 text-xs font-mono text-zinc-100 focus:outline-none focus:border-zinc-600"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {DURATION_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => applyPreset(preset.hours, preset.minutes)}
                className="px-2 py-0.5 rounded bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-[10px] font-mono text-zinc-300 transition cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="text-xs">
          <label className="block text-zinc-300 font-medium mb-1">Heading / Topic</label>
          <input
            type="text"
            value={formTitle}
            onChange={(e) => setFormTitle(e.target.value)}
            placeholder={selectedTrack.defaultTitle}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-2 text-xs text-zinc-200 focus:outline-none focus:border-zinc-600"
          />
        </div>

        <div className="text-xs">
          <label className="block text-zinc-300 font-medium mb-1 flex items-center justify-between">
            <span>Notes</span>
            <span className="text-[10px] text-zinc-500 font-normal">(Optional)</span>
          </label>
          <textarea
            rows={2}
            value={formNotes}
            onChange={(e) => setFormNotes(e.target.value)}
            placeholder="e.g. Solved 3 graph problems, reviewed RAG pipeline..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2.5 text-xs text-zinc-200 focus:outline-none focus:border-zinc-600 resize-none"
          />
        </div>

        {errorMsg && (
          <div className="text-[11px] text-rose-400 bg-rose-950/30 border border-rose-800/40 rounded-lg px-3 py-2">
            {errorMsg}
          </div>
        )}

        <div className="flex items-center justify-end gap-2 pt-2 border-t border-zinc-800">
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-zinc-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="px-4 py-1.5 rounded-lg text-xs font-medium text-white bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>{isSaving ? 'Saving...' : mode === 'edit' ? 'Save Changes' : 'Add Log'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
