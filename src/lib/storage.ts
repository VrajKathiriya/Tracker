import { getSupabaseClient } from './supabase';
import { 
  StudySession, 
  NeetCodeProblemProgress,
  NeetCodeProgressMap,
  SystemDesignLog, 
  WeeklyReview, 
  RoadmapGate, 
  ProjectMilestone, 
  JobApplication,
  RoadmapTrackId,
  RoadmapStepProgressMap,
} from './types';
import { INITIAL_GATES, INITIAL_PROJECTS } from './roadmap-data';
import {
  NEETCODE_250_PROBLEMS,
  NeetCodeProblem,
  getLeetCodeUrl,
  getNeetCodeRowId,
} from './neetcode-data';
import {
  LEGACY_STRIVER_ID_TO_CANONICAL,
  LEGACY_STRIVER_ROW_UUID_TO_CANONICAL,
  STRIVER_A2Z_PROBLEMS,
} from './striver-a2z-data';
import { DSA_31_PROBLEMS } from './dsa-31-data';
import { RISINGBRAIN_PWS_PROBLEMS } from './risingbrain-pws-data';

const LOCAL_STORAGE_KEYS = {
  SESSIONS: 'roadmap_sessions',
  NEETCODE_150: 'roadmap_neetcode_150',
  NEETCODE_150_V2: 'roadmap_neetcode_150_v2',
  SYSTEM_DESIGN: 'roadmap_system_design',
  WEEKLY_REVIEWS: 'roadmap_weekly_reviews',
  GATES: 'roadmap_gates',
  PROJECTS: 'roadmap_projects',
  APPLICATIONS: 'roadmap_applications',
};

// --- Helper: Local Storage Fallback Initializer ---
function getLocal<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setLocal<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('Local storage write error:', err);
  }
}

/** Clears cached tracker data in localStorage (used when signing out). */
export function clearLocalTrackerCache(): void {
  if (typeof window === 'undefined') return;
  try {
    Object.values(LOCAL_STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
  } catch (err) {
    console.error('Local storage clear error:', err);
  }
}

// -------------------------------------------------------------
// 1. STUDY SESSIONS
// -------------------------------------------------------------
export async function fetchStudySessions(): Promise<StudySession[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('study_sessions')
        .select('*')
        .order('session_date', { ascending: false })
        .order('created_at', { ascending: false });

      if (!error && data) {
        const cloudSessions = data as StudySession[];
        // Database is single source of truth: overwrite local cache with cloud data
        setLocal(LOCAL_STORAGE_KEYS.SESSIONS, cloudSessions);
        return cloudSessions;
      }

      if (error) {
        console.warn(`[Supabase fetchStudySessions (${error.code})]: ${error.message}`);
      }
    } catch (err) {
      console.warn('[Supabase fetchStudySessions exception]:', err);
    }
  }
  return getLocal<StudySession[]>(LOCAL_STORAGE_KEYS.SESSIONS, []);
}

export async function saveStudySession(session: Omit<StudySession, 'id' | 'created_at'>): Promise<StudySession> {
  const newSession: StudySession = {
    ...session,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };

  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      let { data, error } = await supabase
        .from('study_sessions')
        .insert([newSession])
        .select()
        .single();

      // If Postgres table in Supabase doesn't have duration_seconds column yet, retry without it
      if (error && (error.code === 'PGRST204' || error.message?.includes('duration_seconds'))) {
        const { duration_seconds, ...withoutSeconds } = newSession;
        const retry = await supabase
          .from('study_sessions')
          .insert([withoutSeconds])
          .select()
          .single();
        data = retry.data;
        error = retry.error;
      }

      if (!error && data) {
        const saved = { ...newSession, ...data } as StudySession;
        const existing = getLocal<StudySession[]>(LOCAL_STORAGE_KEYS.SESSIONS, []);
        const updated = [saved, ...existing.filter(s => s.id !== saved.id)];
        setLocal(LOCAL_STORAGE_KEYS.SESSIONS, updated);
        return saved;
      }

      if (error) {
        console.error(`[Supabase saveStudySession Error ${error.code}]: ${error.message}. Hint: ${error.hint || 'Grant permissions to anon role'}`);
      }
    } catch (err) {
      console.error('[Supabase saveStudySession exception]:', err);
    }
  }

  // Fallback to local storage
  const existing = getLocal<StudySession[]>(LOCAL_STORAGE_KEYS.SESSIONS, []);
  const updated = [newSession, ...existing];
  setLocal(LOCAL_STORAGE_KEYS.SESSIONS, updated);
  return newSession;
}

/** Returns session duration in seconds, preferring exact duration_seconds when positive. */
export function getSessionSeconds(session: StudySession): number {
  if (typeof session.duration_seconds === 'number' && session.duration_seconds > 0) {
    return session.duration_seconds;
  }
  return session.duration_minutes * 60;
}

export async function updateStudySession(session: StudySession): Promise<StudySession> {
  const normalized: StudySession = {
    ...session,
    block_number: session.block_number ?? null,
  };
  const updatePayload = {
    session_date: normalized.session_date,
    category: normalized.category,
    duration_minutes: normalized.duration_minutes,
    duration_seconds: normalized.duration_seconds ?? normalized.duration_minutes * 60,
    block_number: normalized.block_number ?? null,
    title: normalized.title ?? null,
    notes: normalized.notes ?? null,
  };

  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      let { data, error } = await supabase
        .from('study_sessions')
        .update(updatePayload)
        .eq('id', normalized.id)
        .select()
        .single();

      // If Postgres table in Supabase doesn't have duration_seconds column yet, retry without it
      if (error && (error.code === 'PGRST204' || error.message?.includes('duration_seconds'))) {
        const { duration_seconds: _unused, ...withoutSeconds } = updatePayload;
        void _unused;
        const retry = await supabase
          .from('study_sessions')
          .update(withoutSeconds)
          .eq('id', normalized.id)
          .select()
          .single();
        data = retry.data;
        error = retry.error;
      }

      if (!error && data) {
        const saved = { ...normalized, ...data } as StudySession;
        const existing = getLocal<StudySession[]>(LOCAL_STORAGE_KEYS.SESSIONS, []);
        const updated = existing.map(s => s.id === saved.id ? saved : s);
        setLocal(LOCAL_STORAGE_KEYS.SESSIONS, updated);
        return saved;
      }

      if (error) {
        console.warn(`[Supabase updateStudySession Error ${error.code}]:`, error.message);
      }
    } catch (err) {
      console.warn('[Supabase updateStudySession exception]:', err);
    }
  }
  const existing = getLocal<StudySession[]>(LOCAL_STORAGE_KEYS.SESSIONS, []);
  const updated = existing.map(s => s.id === normalized.id ? normalized : s);
  setLocal(LOCAL_STORAGE_KEYS.SESSIONS, updated);
  return normalized;
}

export async function deleteStudySession(id: string): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { error } = await supabase.from('study_sessions').delete().eq('id', id);
      if (error) {
        console.warn(`[Supabase deleteStudySession Error ${error.code}]:`, error.message);
      }
    } catch (err) {
      console.warn('[Supabase deleteStudySession exception]:', err);
    }
  }
  const existing = getLocal<StudySession[]>(LOCAL_STORAGE_KEYS.SESSIONS, []);
  setLocal(LOCAL_STORAGE_KEYS.SESSIONS, existing.filter(s => s.id !== id));
}

// -------------------------------------------------------------
// 2. DSA CHECKLIST PROGRESS (NeetCode 150/250, Striver A2Z, DSA-31 & Pattern Wise synced via problems_log)
// -------------------------------------------------------------
const ALL_DSA_PROBLEMS: NeetCodeProblem[] = [
  ...NEETCODE_250_PROBLEMS,
  ...STRIVER_A2Z_PROBLEMS,
  ...DSA_31_PROBLEMS,
  ...RISINGBRAIN_PWS_PROBLEMS,
];

function resolveProblemRowUuid(problem: NeetCodeProblem): string {
  if (problem.rowUuid) return problem.rowUuid;
  return getNeetCodeRowId(problem.lcNumber ?? problem.number);
}

function resolveProblemUrl(problem: NeetCodeProblem): string {
  return problem.url ?? getLeetCodeUrl(problem.slug);
}

const allDsaIdSet = new Set<string>(ALL_DSA_PROBLEMS.map((p) => p.id));
const dsaIdByRowId = new Map<string, string>();
const dsaRowIdByProblemId = new Map<string, string>();
for (const p of ALL_DSA_PROBLEMS) {
  const rowId = resolveProblemRowUuid(p);
  if (!dsaIdByRowId.has(rowId)) {
    dsaIdByRowId.set(rowId, p.id);
  }
  if (!dsaRowIdByProblemId.has(p.id)) {
    dsaRowIdByProblemId.set(p.id, rowId);
  }
}
const neetCodeIdByTitle = new Map<string, string>(
  NEETCODE_250_PROBLEMS.map((p) => [p.title.toLowerCase(), p.id])
);
const legacyRowIdsByProblem = new Map<string, string[]>();
const pendingNeetCodeOps = new Map<string, Promise<void>>();

function mergeProgressEntry(
  target: NeetCodeProgressMap,
  id: string,
  entry: NeetCodeProblemProgress
): void {
  const prev = target[id];
  if (!prev) {
    target[id] = entry;
    return;
  }
  const solved = prev.solved || entry.solved;
  const revised = prev.revised || entry.revised;
  const note = prev.note || entry.note;
  target[id] = {
    solved,
    ...(solved ? { solvedDate: prev.solvedDate || entry.solvedDate } : {}),
    revised,
    ...(revised ? { revisedDate: prev.revisedDate || entry.revisedDate } : {}),
    ...(note ? { note } : {}),
  };
}

function readLocalNeetCodeProgress(): NeetCodeProgressMap {
  const v2 = getLocal<NeetCodeProgressMap | null>(LOCAL_STORAGE_KEYS.NEETCODE_150_V2, null);
  if (v2 && typeof v2 === 'object') {
    const normalized: NeetCodeProgressMap = {};
    let migratedAny = false;
    for (const [id, entry] of Object.entries(v2)) {
      const canonicalId = LEGACY_STRIVER_ID_TO_CANONICAL[id] ?? id;
      if (canonicalId !== id) migratedAny = true;
      mergeProgressEntry(normalized, canonicalId, entry);
    }
    if (migratedAny) {
      writeLocalNeetCodeProgress(normalized);
    }
    return normalized;
  }

  // Migrate legacy string-only map if present
  const legacy = getLocal<Record<string, string>>(LOCAL_STORAGE_KEYS.NEETCODE_150, {});
  const migrated: NeetCodeProgressMap = {};
  for (const [id, date] of Object.entries(legacy)) {
    if (date) {
      const canonicalId = LEGACY_STRIVER_ID_TO_CANONICAL[id] ?? id;
      migrated[canonicalId] = { solved: true, solvedDate: date, revised: false };
    }
  }
  return migrated;
}

function writeLocalNeetCodeProgress(map: NeetCodeProgressMap): void {
  setLocal(LOCAL_STORAGE_KEYS.NEETCODE_150_V2, map);
}

function encodeDsaNotes(problem: NeetCodeProblem, note?: string): string {
  const prefix = problem.rowUuid ? `dsa:${problem.id}` : `neetcode150:${problem.id}`;
  const trimmed = note?.trim();
  return trimmed ? `${prefix}\n${trimmed}` : prefix;
}

function parseDsaNotes(raw?: string | null): { markerId?: string; note?: string } {
  if (!raw) return {};
  for (const prefix of ['neetcode150:', 'dsa:']) {
    if (raw.startsWith(prefix)) {
      const newlineIdx = raw.indexOf('\n');
      if (newlineIdx === -1) {
        return { markerId: raw.slice(prefix.length) };
      }
      const markerId = raw.slice(prefix.length, newlineIdx);
      const note = raw.slice(newlineIdx + 1).trim();
      return { markerId, ...(note ? { note } : {}) };
    }
  }
  const trimmed = raw.trim();
  return trimmed ? { note: trimmed } : {};
}

export async function fetchNeetCodeProgress(): Promise<NeetCodeProgressMap> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('problems_log')
        .select('id, title, solved_date, solve_status, mistake_notes, reviewed_7d');

      if (!error && data) {
        legacyRowIdsByProblem.clear();
        const progressMap: NeetCodeProgressMap = {};
        const fallbackDate = new Date().toISOString().split('T')[0];

        for (const row of data as Array<{
          id: string;
          title?: string;
          solved_date?: string;
          solve_status?: string;
          mistake_notes?: string | null;
          reviewed_7d?: boolean;
        }>) {
          const { markerId, note } = parseDsaNotes(row.mistake_notes);
          const resolvedMarker = markerId
            ? LEGACY_STRIVER_ID_TO_CANONICAL[markerId] ?? markerId
            : undefined;
          // Match explicit marker or deterministic row UUID before legacy title fallback
          const problemId =
            (resolvedMarker && allDsaIdSet.has(resolvedMarker) ? resolvedMarker : undefined) ||
            LEGACY_STRIVER_ROW_UUID_TO_CANONICAL[row.id] ||
            dsaIdByRowId.get(row.id) ||
            (row.title ? neetCodeIdByTitle.get(row.title.toLowerCase()) : undefined);

          if (problemId) {
            const isSolved = row.solve_status !== 'failed';
            const isRevised = Boolean(row.reviewed_7d);
            if (isSolved || isRevised || note) {
              mergeProgressEntry(progressMap, problemId, {
                solved: isSolved,
                ...(isSolved ? { solvedDate: row.solved_date || fallbackDate } : {}),
                revised: isRevised,
                ...(isRevised ? { revisedDate: row.solved_date || fallbackDate } : {}),
                ...(note ? { note } : {}),
              });
            }
            const canonicalRowId = dsaRowIdByProblemId.get(problemId);
            if (row.id !== canonicalRowId) {
              const existing = legacyRowIdsByProblem.get(problemId) ?? [];
              existing.push(row.id);
              legacyRowIdsByProblem.set(problemId, existing);
            }
          }
        }

        writeLocalNeetCodeProgress(progressMap);
        return progressMap;
      }

      if (error) {
        console.warn(`[Supabase fetchNeetCodeProgress (${error.code})]: ${error.message}`);
      }
    } catch (err) {
      console.warn('[Supabase fetchNeetCodeProgress exception]:', err);
    }
  }
  return readLocalNeetCodeProgress();
}

async function persistNeetCodeProgress(
  problem: NeetCodeProblem,
  nextState: NeetCodeProblemProgress
): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) return;

  const rowId = resolveProblemRowUuid(problem);
  const legacyIds = legacyRowIdsByProblem.get(problem.id) ?? [];
  const today = new Date().toISOString().split('T')[0];
  const hasNote = Boolean(nextState.note?.trim());

  try {
    if (nextState.solved || nextState.revised || hasNote) {
      const { error } = await supabase.from('problems_log').upsert(
        [
          {
            id: rowId,
            solved_date: nextState.solvedDate || nextState.revisedDate || today,
            title: problem.title,
            url: resolveProblemUrl(problem),
            difficulty: problem.difficulty,
            topic: problem.topic,
            solve_status: nextState.solved ? 'clean_solve' : 'failed',
            reviewed_7d: nextState.revised,
            mistake_notes: encodeDsaNotes(problem, nextState.note),
          },
        ],
        { onConflict: 'id' }
      );
      if (error) {
        console.warn(`[Supabase saveNeetCodeProgress upsert (${error.code})]: ${error.message}`);
      } else if (legacyIds.length > 0) {
        await supabase.from('problems_log').delete().in('id', legacyIds);
        legacyRowIdsByProblem.delete(problem.id);
      }
    } else {
      const idsToDelete = Array.from(new Set([rowId, ...legacyIds]));
      const { error } = await supabase.from('problems_log').delete().in('id', idsToDelete);
      if (!error) {
        legacyRowIdsByProblem.delete(problem.id);
      } else {
        console.warn(`[Supabase saveNeetCodeProgress delete (${error.code})]: ${error.message}`);
      }
    }
  } catch (err) {
    console.warn('[Supabase saveNeetCodeProgress exception]:', err);
  }
}

export async function saveNeetCodeProblemProgress(
  problem: NeetCodeProblem,
  nextState: NeetCodeProblemProgress
): Promise<void> {
  const normalizedNote = nextState.note?.trim() || undefined;
  const normalizedState: NeetCodeProblemProgress = {
    ...nextState,
    ...(normalizedNote ? { note: normalizedNote } : {}),
  };
  if (!normalizedNote) {
    delete normalizedState.note;
  }

  // Update local cache immediately so fast reloads stay consistent
  const current = readLocalNeetCodeProgress();
  if (normalizedState.solved || normalizedState.revised || normalizedNote) {
    writeLocalNeetCodeProgress({ ...current, [problem.id]: normalizedState });
  } else {
    const nextMap = { ...current };
    delete nextMap[problem.id];
    writeLocalNeetCodeProgress(nextMap);
  }

  // Serialize cloud writes per problem to avoid out-of-order races on rapid edits
  const previous = pendingNeetCodeOps.get(problem.id) ?? Promise.resolve();
  const operation = previous.then(() => persistNeetCodeProgress(problem, normalizedState));
  pendingNeetCodeOps.set(
    problem.id,
    operation.catch(() => {})
  );
  return operation;
}

// -------------------------------------------------------------
// 3. SYSTEM DESIGN LOG
// -------------------------------------------------------------
export async function fetchSystemDesignLogs(): Promise<SystemDesignLog[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('system_design_log')
        .select('*')
        .order('practiced_date', { ascending: false });

      if (!error && data) {
        const cloudDesigns = data as SystemDesignLog[];
        setLocal(LOCAL_STORAGE_KEYS.SYSTEM_DESIGN, cloudDesigns);
        return cloudDesigns;
      }
    } catch (err) {
      console.warn('[Supabase fetchSystemDesignLogs exception]:', err);
    }
  }
  return getLocal<SystemDesignLog[]>(LOCAL_STORAGE_KEYS.SYSTEM_DESIGN, []);
}

export async function saveSystemDesignLog(entry: Omit<SystemDesignLog, 'id' | 'created_at'>): Promise<SystemDesignLog> {
  const newEntry: SystemDesignLog = {
    ...entry,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };

  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('system_design_log')
        .insert([newEntry])
        .select()
        .single();
      if (!error && data) {
        const saved = data as SystemDesignLog;
        const existing = getLocal<SystemDesignLog[]>(LOCAL_STORAGE_KEYS.SYSTEM_DESIGN, []);
        setLocal(LOCAL_STORAGE_KEYS.SYSTEM_DESIGN, [saved, ...existing.filter(s => s.id !== saved.id)]);
        return saved;
      }
    } catch (err) {
      console.warn('[Supabase saveSystemDesignLog exception]:', err);
    }
  }

  const existing = getLocal<SystemDesignLog[]>(LOCAL_STORAGE_KEYS.SYSTEM_DESIGN, []);
  const updated = [newEntry, ...existing];
  setLocal(LOCAL_STORAGE_KEYS.SYSTEM_DESIGN, updated);
  return newEntry;
}

// -------------------------------------------------------------
// 4. WEEKLY REVIEWS (Sunday Ritual)
// -------------------------------------------------------------
export async function fetchWeeklyReviews(): Promise<WeeklyReview[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('weekly_reviews')
        .select('*')
        .order('week_number', { ascending: false });
      if (!error && data) {
        setLocal(LOCAL_STORAGE_KEYS.WEEKLY_REVIEWS, data as WeeklyReview[]);
        return data as WeeklyReview[];
      }
    } catch (err) {
      console.warn('[Supabase fetchWeeklyReviews exception]:', err);
    }
  }
  return getLocal<WeeklyReview[]>(LOCAL_STORAGE_KEYS.WEEKLY_REVIEWS, []);
}

export async function saveWeeklyReview(review: Omit<WeeklyReview, 'id' | 'created_at'>): Promise<WeeklyReview> {
  const newReview: WeeklyReview = {
    ...review,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };

  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('weekly_reviews')
        .upsert([newReview], { onConflict: 'week_number' })
        .select()
        .single();
      if (!error && data) {
        const saved = data as WeeklyReview;
        const existing = getLocal<WeeklyReview[]>(LOCAL_STORAGE_KEYS.WEEKLY_REVIEWS, []);
        const filtered = existing.filter(r => r.week_number !== review.week_number);
        setLocal(LOCAL_STORAGE_KEYS.WEEKLY_REVIEWS, [saved, ...filtered].sort((a, b) => b.week_number - a.week_number));
        return saved;
      }
    } catch (err) {
      console.warn('[Supabase saveWeeklyReview exception]:', err);
    }
  }

  const existing = getLocal<WeeklyReview[]>(LOCAL_STORAGE_KEYS.WEEKLY_REVIEWS, []);
  const filtered = existing.filter(r => r.week_number !== review.week_number);
  const updated = [newReview, ...filtered].sort((a, b) => b.week_number - a.week_number);
  setLocal(LOCAL_STORAGE_KEYS.WEEKLY_REVIEWS, updated);
  return newReview;
}

// -------------------------------------------------------------
// 5. ROADMAP GATES (Month 3, 6, 8)
// -------------------------------------------------------------
export async function fetchRoadmapGates(): Promise<RoadmapGate[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('roadmap_gates')
        .select('*')
        .order('target_month', { ascending: true });
      if (!error && data && data.length > 0) {
        setLocal(LOCAL_STORAGE_KEYS.GATES, data as RoadmapGate[]);
        return data as RoadmapGate[];
      }
    } catch (err) {
      console.warn('[Supabase fetchRoadmapGates exception]:', err);
    }
  }
  return getLocal<RoadmapGate[]>(LOCAL_STORAGE_KEYS.GATES, INITIAL_GATES);
}

export async function updateRoadmapGate(gate: RoadmapGate): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      await supabase.from('roadmap_gates').upsert(gate);
    } catch (err) {
      console.warn('[Supabase updateRoadmapGate exception]:', err);
    }
  }
  const existing = getLocal<RoadmapGate[]>(LOCAL_STORAGE_KEYS.GATES, INITIAL_GATES);
  const updated = existing.map(g => g.id === gate.id ? gate : g);
  setLocal(LOCAL_STORAGE_KEYS.GATES, updated);
}

// -------------------------------------------------------------
// 6. PROJECTS (RAG, CRM Agent, AI Service)
// -------------------------------------------------------------
export async function fetchProjectMilestones(): Promise<ProjectMilestone[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('project_milestones')
        .select('*')
        .order('phase', { ascending: true });
      if (!error && data && data.length > 0) {
        setLocal(LOCAL_STORAGE_KEYS.PROJECTS, data as ProjectMilestone[]);
        return data as ProjectMilestone[];
      }
    } catch (err) {
      console.warn('[Supabase fetchProjectMilestones exception]:', err);
    }
  }
  return getLocal<ProjectMilestone[]>(LOCAL_STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
}

export async function updateProjectMilestone(project: ProjectMilestone): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      await supabase.from('project_milestones').upsert(project);
    } catch (err) {
      console.warn('[Supabase updateProjectMilestone exception]:', err);
    }
  }
  const existing = getLocal<ProjectMilestone[]>(LOCAL_STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS);
  const updated = existing.map(p => p.id === project.id ? project : p);
  setLocal(LOCAL_STORAGE_KEYS.PROJECTS, updated);
}

// -------------------------------------------------------------
// 7. JOB APPLICATIONS & REFERRALS
// -------------------------------------------------------------
export async function fetchJobApplications(): Promise<JobApplication[]> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('job_applications')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) {
        setLocal(LOCAL_STORAGE_KEYS.APPLICATIONS, data as JobApplication[]);
        return data as JobApplication[];
      }
    } catch (err) {
      console.warn('[Supabase fetchJobApplications exception]:', err);
    }
  }
  return getLocal<JobApplication[]>(LOCAL_STORAGE_KEYS.APPLICATIONS, []);
}

export async function saveJobApplication(app: Omit<JobApplication, 'id' | 'created_at'>): Promise<JobApplication> {
  const newApp: JobApplication = {
    ...app,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };

  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('job_applications')
        .insert([newApp])
        .select()
        .single();
      if (!error && data) {
        const saved = data as JobApplication;
        const existing = getLocal<JobApplication[]>(LOCAL_STORAGE_KEYS.APPLICATIONS, []);
        setLocal(LOCAL_STORAGE_KEYS.APPLICATIONS, [saved, ...existing.filter(a => a.id !== saved.id)]);
        return saved;
      }
    } catch (err) {
      console.warn('[Supabase saveJobApplication exception]:', err);
    }
  }

  const existing = getLocal<JobApplication[]>(LOCAL_STORAGE_KEYS.APPLICATIONS, []);
  const updated = [newApp, ...existing];
  setLocal(LOCAL_STORAGE_KEYS.APPLICATIONS, updated);
  return newApp;
}

export async function updateJobApplication(app: JobApplication): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      await supabase.from('job_applications').upsert(app);
    } catch (err) {
      console.warn('[Supabase updateJobApplication exception]:', err);
    }
  }
  const existing = getLocal<JobApplication[]>(LOCAL_STORAGE_KEYS.APPLICATIONS, []);
  const updated = existing.map(a => a.id === app.id ? app : a);
  setLocal(LOCAL_STORAGE_KEYS.APPLICATIONS, updated);
}

export async function deleteJobApplication(id: string): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase) {
    try {
      await supabase.from('job_applications').delete().eq('id', id);
    } catch (err) {
      console.warn('[Supabase deleteJobApplication exception]:', err);
    }
  }
  const existing = getLocal<JobApplication[]>(LOCAL_STORAGE_KEYS.APPLICATIONS, []);
  setLocal(LOCAL_STORAGE_KEYS.APPLICATIONS, existing.filter(a => a.id !== id));
}

// -------------------------------------------------------------
// 8. LEARNHUB ROADMAP STEP PROGRESS (Supabase DB only — no localStorage)
// -------------------------------------------------------------
export function emptyRoadmapStepProgress(): RoadmapStepProgressMap {
  return {
    learnhub_ai: [],
    learnhub_hld: [],
    learnhub_lld: [],
  };
}

export async function fetchRoadmapStepProgress(): Promise<RoadmapStepProgressMap> {
  const result = emptyRoadmapStepProgress();
  const supabase = getSupabaseClient();
  if (!supabase) return result;

  try {
    const { data, error } = await supabase
      .from('roadmap_step_progress')
      .select('track_id, step_id, is_completed')
      .eq('is_completed', true);

    if (error) {
      console.warn(`[Supabase fetchRoadmapStepProgress (${error.code})]: ${error.message}`);
      return result;
    }

    if (data) {
      for (const row of data as Array<{ track_id: RoadmapTrackId; step_id: string; is_completed: boolean }>) {
        if (row.is_completed && row.track_id in result) {
          result[row.track_id].push(row.step_id);
        }
      }
    }
  } catch (err) {
    console.warn('[Supabase fetchRoadmapStepProgress exception]:', err);
  }

  return result;
}

export async function saveRoadmapStepProgress(
  trackId: RoadmapTrackId,
  stepId: string,
  isCompleted: boolean
): Promise<{ error: string | null }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { error: 'Supabase is not configured. Sign in or connect your database to save progress.' };
  }

  try {
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return { error: 'Sign in required to save roadmap progress to database.' };
    }

    const now = new Date().toISOString();
    const { error } = await supabase
      .from('roadmap_step_progress')
      .upsert(
        {
          user_id: user.id,
          track_id: trackId,
          step_id: stepId,
          is_completed: isCompleted,
          completed_at: isCompleted ? now : null,
          updated_at: now,
        },
        { onConflict: 'user_id,track_id,step_id' }
      );

    if (error) {
      console.error(`[Supabase saveRoadmapStepProgress (${error.code})]: ${error.message}`);
      return { error: error.message };
    }

    return { error: null };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to save progress to database.';
    console.error('[Supabase saveRoadmapStepProgress exception]:', err);
    return { error: msg };
  }
}
