'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Navbar, ActiveTab } from '@/components/Navbar';
import { AuthGate } from '@/components/AuthGate';
import { ActiveTimer } from '@/components/ActiveTimer';
import { HoursSummaryCards, WeeklyAnalysisStack } from '@/components/HoursAnalytics';
import { ActivityCalendar } from '@/components/ActivityCalendar';
import { DsaView } from '@/components/DsaView';
import { SystemDesignView } from '@/components/SystemDesignView';
import { ProjectsView } from '@/components/ProjectsView';
import { RoadmapGatesView } from '@/components/RoadmapGatesView';
import { SundayReviewView } from '@/components/SundayReviewView';
import { JobHuntView } from '@/components/JobHuntView';

import { 
  fetchStudySessions, 
  fetchNeetCodeProgress, 
  saveNeetCodeProblemProgress,
  fetchSystemDesignLogs, 
  fetchWeeklyReviews, 
  fetchRoadmapGates, 
  fetchProjectMilestones, 
  fetchJobApplications,
  fetchRoadmapStepProgress,
  saveRoadmapStepProgress,
  emptyRoadmapStepProgress,
  clearLocalTrackerCache
} from '@/lib/storage';
import { ensureSupabaseConfig, getSupabaseClient, signOutFromSupabase } from '@/lib/supabase';
import { NeetCodeProblem } from '@/lib/neetcode-data';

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
} from '@/lib/types';

export default function Home() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('timer');
  const [currentWeek, setCurrentWeek] = useState<number>(1);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [authState, setAuthState] = useState<'checking' | 'unauthenticated' | 'authenticated' | 'local_only'>('checking');
  const [authUserEmail, setAuthUserEmail] = useState<string | null>(null);
  const isAuthenticatedRef = useRef<boolean>(false);

  // Application Data States
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [neetCodeProgress, setNeetCodeProgress] = useState<NeetCodeProgressMap>({});
  const neetCodeProgressRef = useRef<NeetCodeProgressMap>({});
  const [systemDesigns, setSystemDesigns] = useState<SystemDesignLog[]>([]);
  const [weeklyReviews, setWeeklyReviews] = useState<WeeklyReview[]>([]);
  const [gates, setGates] = useState<RoadmapGate[]>([]);
  const [projects, setProjects] = useState<ProjectMilestone[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [roadmapStepProgress, setRoadmapStepProgress] = useState<RoadmapStepProgressMap>(
    emptyRoadmapStepProgress
  );
  const roadmapStepProgressRef = useRef<RoadmapStepProgressMap>(emptyRoadmapStepProgress());
  const [roadmapSaveError, setRoadmapSaveError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      await ensureSupabaseConfig();
      const [
        loadedSessions,
        loadedNeetCodeProgress,
        loadedDesigns,
        loadedReviews,
        loadedGates,
        loadedProjects,
        loadedApps,
        loadedStepProgress,
      ] = await Promise.all([
        fetchStudySessions(),
        fetchNeetCodeProgress(),
        fetchSystemDesignLogs(),
        fetchWeeklyReviews(),
        fetchRoadmapGates(),
        fetchProjectMilestones(),
        fetchJobApplications(),
        fetchRoadmapStepProgress(),
      ]);

      setSessions(loadedSessions);
      neetCodeProgressRef.current = loadedNeetCodeProgress;
      setNeetCodeProgress(loadedNeetCodeProgress);
      setSystemDesigns(loadedDesigns);
      setWeeklyReviews(loadedReviews);
      setGates(loadedGates);
      setProjects(loadedProjects);
      setApplications(loadedApps);
      roadmapStepProgressRef.current = loadedStepProgress;
      setRoadmapStepProgress(loadedStepProgress);
    } catch (err) {
      console.error('Failed to load roadmap data:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateNeetCodeEntry = useCallback(
    (
      problem: NeetCodeProblem,
      buildNext: (current: NeetCodeProblemProgress) => NeetCodeProblemProgress
    ) => {
      const current = neetCodeProgressRef.current[problem.id] ?? {
        solved: false,
        revised: false,
      };
      const nextEntry = buildNext(current);
      const nextMap = { ...neetCodeProgressRef.current };
      if (nextEntry.solved || nextEntry.revised || nextEntry.note?.trim()) {
        nextMap[problem.id] = nextEntry;
      } else {
        delete nextMap[problem.id];
      }
      neetCodeProgressRef.current = nextMap;
      setNeetCodeProgress(nextMap);

      void saveNeetCodeProblemProgress(problem, nextEntry);
    },
    []
  );

  const toggleNeetCodeField = useCallback(
    (problem: NeetCodeProblem, field: 'solved' | 'revised') => {
      const today = new Date().toISOString().split('T')[0];
      updateNeetCodeEntry(problem, (current) => {
        const nextValue = !current[field];
        return {
          ...current,
          [field]: nextValue,
          ...(field === 'solved'
            ? { solvedDate: nextValue ? today : undefined }
            : { revisedDate: nextValue ? today : undefined }),
        };
      });
    },
    [updateNeetCodeEntry]
  );

  const handleToggleNeetCodeSolved = useCallback(
    (problem: NeetCodeProblem) => toggleNeetCodeField(problem, 'solved'),
    [toggleNeetCodeField]
  );

  const handleToggleNeetCodeRevised = useCallback(
    (problem: NeetCodeProblem) => toggleNeetCodeField(problem, 'revised'),
    [toggleNeetCodeField]
  );

  const handleSaveNeetCodeNote = useCallback(
    (problem: NeetCodeProblem, note: string) => {
      const trimmed = note.trim();
      updateNeetCodeEntry(problem, (current) => {
        const next = { ...current };
        if (trimmed) {
          next.note = trimmed;
        } else {
          delete next.note;
        }
        return next;
      });
    },
    [updateNeetCodeEntry]
  );

  const handleToggleRoadmapStep = useCallback(
    async (trackId: RoadmapTrackId, stepId: string) => {
      setRoadmapSaveError(null);
      const prevTrackIds = roadmapStepProgressRef.current[trackId] ?? [];
      const nextCompleted = !prevTrackIds.includes(stepId);
      const nextTrackIds = nextCompleted
        ? [...prevTrackIds, stepId]
        : prevTrackIds.filter((id) => id !== stepId);

      const optimistic: RoadmapStepProgressMap = {
        ...roadmapStepProgressRef.current,
        [trackId]: nextTrackIds,
      };
      roadmapStepProgressRef.current = optimistic;
      setRoadmapStepProgress(optimistic);

      const { error } = await saveRoadmapStepProgress(trackId, stepId, nextCompleted);
      if (error) {
        const currentIds = roadmapStepProgressRef.current[trackId] ?? [];
        const revertedIds = nextCompleted
          ? currentIds.filter((id) => id !== stepId)
          : currentIds.includes(stepId)
            ? currentIds
            : [...currentIds, stepId];
        const reverted: RoadmapStepProgressMap = {
          ...roadmapStepProgressRef.current,
          [trackId]: revertedIds,
        };
        roadmapStepProgressRef.current = reverted;
        setRoadmapStepProgress(reverted);
        setRoadmapSaveError(error);
      }
    },
    []
  );

  useEffect(() => {
    let active = true;
    let subscription: { unsubscribe: () => void } | null = null;

    const resetWorkspaceState = () => {
      clearLocalTrackerCache();
      setSessions([]);
      neetCodeProgressRef.current = {};
      setNeetCodeProgress({});
      setSystemDesigns([]);
      setWeeklyReviews([]);
      setGates([]);
      setProjects([]);
      setApplications([]);
      const emptyProgress = emptyRoadmapStepProgress();
      roadmapStepProgressRef.current = emptyProgress;
      setRoadmapStepProgress(emptyProgress);
      setRoadmapSaveError(null);
    };

    const initApp = async () => {
      await ensureSupabaseConfig();
      if (!active) return;

      setSelectedDate(new Date().toISOString().split('T')[0]);
      const savedWeek = localStorage.getItem('tracker_current_week');
      if (savedWeek) {
        setCurrentWeek(Number(savedWeek));
      }

      const supabase = getSupabaseClient();
      if (!supabase) {
        isAuthenticatedRef.current = true;
        setAuthState('local_only');
        await loadData();
        return;
      }

      const { data: { session } } = await supabase.auth.getSession();
      if (!active) return;

      if (session) {
        const { data: { user }, error } = await supabase.auth.getUser();
        if (!active) return;

        const isAuthRejected =
          error && (error.status === 401 || error.status === 403 || error.code === 'user_not_found');

        if (user && !error) {
          isAuthenticatedRef.current = true;
          setAuthUserEmail(user.email ?? null);
          setAuthState('authenticated');
          await loadData();
        } else if (!isAuthRejected && session.user) {
          // Temporary network hiccup while offline; keep local cached view active
          isAuthenticatedRef.current = true;
          setAuthUserEmail(session.user.email ?? null);
          setAuthState('authenticated');
          await loadData();
        } else {
          await supabase.auth.signOut();
          resetWorkspaceState();
          if (!active) return;
          isAuthenticatedRef.current = false;
          setAuthUserEmail(null);
          setAuthState('unauthenticated');
          setIsLoading(false);
        }
      } else {
        isAuthenticatedRef.current = false;
        setAuthUserEmail(null);
        setAuthState('unauthenticated');
        setIsLoading(false);
      }

      const { data } = supabase.auth.onAuthStateChange(async (event, nextSession) => {
        if (!active) return;
        if (event === 'SIGNED_IN' && nextSession?.user) {
          const wasAuthenticated = isAuthenticatedRef.current;
          isAuthenticatedRef.current = true;
          setAuthUserEmail(nextSession.user.email ?? null);
          setAuthState('authenticated');
          if (!wasAuthenticated) {
            setIsLoading(true);
          }
          await loadData();
        } else if (event === 'SIGNED_OUT') {
          isAuthenticatedRef.current = false;
          resetWorkspaceState();
          setAuthUserEmail(null);
          setAuthState('unauthenticated');
          setIsLoading(false);
        } else if (event === 'TOKEN_REFRESHED' && nextSession?.user) {
          setAuthUserEmail(nextSession.user.email ?? null);
        }
      });

      subscription = data.subscription;
    };

    void initApp();

    return () => {
      active = false;
      subscription?.unsubscribe();
    };
  }, [loadData]);

  const handleSignOut = async () => {
    await signOutFromSupabase();
  };

  const handleWeekChange = (w: number) => {
    setCurrentWeek(w);
    localStorage.setItem('tracker_current_week', String(w));
  };

  const totalMinutes = sessions.reduce((acc, s) => acc + s.duration_minutes, 0);
  const totalHours = totalMinutes / 60;

  if (authState === 'checking') {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs text-zinc-400 font-medium">Checking session...</span>
        </div>
      </div>
    );
  }

  if (authState === 'unauthenticated') {
    return <AuthGate />;
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        currentWeek={currentWeek}
        onWeekChange={handleWeekChange}
        totalHoursCompleted={totalHours}
        userEmail={authUserEmail}
        onSignOut={authState === 'authenticated' ? handleSignOut : undefined}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6">
        {isLoading ? (
          <div className="flex items-center justify-center min-h-[50vh]">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-xs text-zinc-400 font-medium">Loading your roadmap workspace...</span>
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-fadeIn">
            {activeTab === 'timer' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Desktop left column (8 cols); contents on mobile so WeeklyAnalysisStack renders last */}
                <div className="contents lg:flex lg:flex-col lg:gap-6 lg:col-span-8 min-w-0">
                  <div className="order-1 lg:order-none">
                    <ActiveTimer 
                      sessions={sessions} 
                      onSessionLogged={loadData} 
                      onNavigateTab={setActiveTab} 
                    />
                  </div>
                  <div className="order-2 lg:order-none">
                    <HoursSummaryCards
                      sessions={sessions}
                      currentWeek={currentWeek}
                    />
                  </div>
                  <div className="order-4 lg:order-none">
                    <WeeklyAnalysisStack
                      sessions={sessions}
                      currentWeek={currentWeek}
                    />
                  </div>
                </div>
                <div className="order-3 lg:order-none lg:col-span-4 space-y-6 min-w-0">
                  <ActivityCalendar
                    sessions={sessions}
                    selectedDate={selectedDate}
                    onSelectDate={setSelectedDate}
                    onSessionDeleted={loadData}
                    onSessionsChanged={loadData}
                  />
                </div>
              </div>
            )}

            {activeTab === 'dsa' && (
              <DsaView
                neetCodeProgress={neetCodeProgress}
                onToggleNeetCodeSolved={handleToggleNeetCodeSolved}
                onToggleNeetCodeRevised={handleToggleNeetCodeRevised}
                onSaveNeetCodeNote={handleSaveNeetCodeNote}
              />
            )}

            {activeTab === 'system_design' && (
              <SystemDesignView
                logs={systemDesigns}
                onRefresh={loadData}
                hldCompletedIds={roadmapStepProgress.learnhub_hld}
                lldCompletedIds={roadmapStepProgress.learnhub_lld}
                onToggleRoadmapStep={handleToggleRoadmapStep}
                roadmapSaveError={roadmapSaveError}
              />
            )}

            {activeTab === 'projects' && (
              <ProjectsView
                projects={projects}
                onRefresh={loadData}
                aiCompletedIds={roadmapStepProgress.learnhub_ai}
                onToggleRoadmapStep={handleToggleRoadmapStep}
                roadmapSaveError={roadmapSaveError}
              />
            )}

            {activeTab === 'gates' && (
              <RoadmapGatesView
                gates={gates}
                onRefresh={loadData}
                currentWeek={currentWeek}
              />
            )}

            {activeTab === 'sunday' && (
              <SundayReviewView
                reviews={weeklyReviews}
                onRefresh={loadData}
                currentWeek={currentWeek}
              />
            )}

            {activeTab === 'jobs' && (
              <JobHuntView
                applications={applications}
                onRefresh={loadData}
              />
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-zinc-900 bg-zinc-950 py-6 text-center text-xs text-zinc-600">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>
            SDE-First, Applied AI Engineer 10-Month Roadmap • Target: 30+ LPA
          </span>
          <span className="text-zinc-500">
            44 Weeks • 1,760 Hours • 4 Daily Blocks • 3 Decision Gates
          </span>
        </div>
      </footer>
    </div>
  );
}
