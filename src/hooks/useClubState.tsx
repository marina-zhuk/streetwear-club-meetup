"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { styleProfiles } from "@/data/quiz";
import type { StyleProfile, StyleTag } from "@/data/types";

export type MemberProfile = {
  nickname: string;
  city: string;
  interests: string[];
  joinedAt: string;
  status: "member";
};

export type QuizResult = {
  profile: StyleProfile;
  answers: Record<string, StyleTag>;
  completedAt: string;
};

type ClubState = {
  member: MemberProfile | null;
  quizResult: QuizResult | null;
  points: number;
  interestedMeetups: string[];
  savedMeetups: string[];
  interestedDrops: string[];
  earlyAccessDrops: string[];
  referralCount: number;
  inviteCopied: boolean;
};

type JoinInput = {
  nickname: string;
  city: string;
  interests: string[];
};

type ClubStateContextValue = ClubState & {
  hydrated: boolean;
  joinClub: (input: JoinInput) => void;
  completeQuiz: (answers: Record<string, StyleTag>) => void;
  toggleMeetupInterest: (id: string) => void;
  toggleMeetupSave: (id: string) => void;
  toggleDropInterest: (id: string) => void;
  unlockEarlyAccess: (id: string) => void;
  copyInvite: () => void;
  addMockInvite: () => void;
  resetDemoState: () => void;
};

const STORAGE_KEY = "streetwear-club-state-v1";

const initialState: ClubState = {
  member: null,
  quizResult: null,
  points: 0,
  interestedMeetups: [],
  savedMeetups: [],
  interestedDrops: [],
  earlyAccessDrops: [],
  referralCount: 0,
  inviteCopied: false,
};

const ClubStateContext = createContext<ClubStateContextValue | null>(null);

function uniqueToggle(list: string[], id: string) {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

function safeParseState(value: string | null): ClubState {
  if (!value) {
    return initialState;
  }

  try {
    return { ...initialState, ...JSON.parse(value) };
  } catch {
    return initialState;
  }
}

function resolveStyleProfile(answers: Record<string, StyleTag>) {
  const tally = Object.values(answers).reduce<Record<StyleTag, number>>(
    (acc, tag) => {
      acc[tag] += 1;
      return acc;
    },
    {
      archive: 0,
      technical: 0,
      minimal: 0,
      graphic: 0,
      luxury: 0,
      skate: 0,
    },
  );

  const topTag = Object.entries(tally).sort((a, b) => b[1] - a[1])[0]?.[0] as
    | StyleTag
    | undefined;

  return styleProfiles[topTag ?? "technical"];
}

export function ClubStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ClubState>(initialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setState(safeParseState(window.localStorage.getItem(STORAGE_KEY)));
      setHydrated(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (hydrated) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [hydrated, state]);

  const updateState = useCallback((updater: (current: ClubState) => ClubState) => {
    setState((current) => updater(current));
  }, []);

  const joinClub = useCallback(
    (input: JoinInput) => {
      updateState((current) => ({
        ...current,
        member: {
          nickname: input.nickname.trim(),
          city: input.city,
          interests: input.interests,
          joinedAt: current.member?.joinedAt ?? new Date().toISOString(),
          status: "member",
        },
        points: current.member ? current.points : current.points + 120,
      }));
    },
    [updateState],
  );

  const completeQuiz = useCallback(
    (answers: Record<string, StyleTag>) => {
      updateState((current) => ({
        ...current,
        quizResult: {
          profile: resolveStyleProfile(answers),
          answers,
          completedAt: new Date().toISOString(),
        },
        points: current.quizResult ? current.points : current.points + 180,
      }));
    },
    [updateState],
  );

  const toggleMeetupInterest = useCallback(
    (id: string) => {
      updateState((current) => {
        const adding = !current.interestedMeetups.includes(id);
        return {
          ...current,
          interestedMeetups: uniqueToggle(current.interestedMeetups, id),
          points: adding ? current.points + 20 : current.points,
        };
      });
    },
    [updateState],
  );

  const toggleMeetupSave = useCallback(
    (id: string) => {
      updateState((current) => {
        const adding = !current.savedMeetups.includes(id);
        return {
          ...current,
          savedMeetups: uniqueToggle(current.savedMeetups, id),
          points: adding ? current.points + 10 : current.points,
        };
      });
    },
    [updateState],
  );

  const toggleDropInterest = useCallback(
    (id: string) => {
      updateState((current) => {
        const adding = !current.interestedDrops.includes(id);
        return {
          ...current,
          interestedDrops: uniqueToggle(current.interestedDrops, id),
          points: adding ? current.points + 25 : current.points,
        };
      });
    },
    [updateState],
  );

  const unlockEarlyAccess = useCallback(
    (id: string) => {
      updateState((current) =>
        current.earlyAccessDrops.includes(id)
          ? current
          : {
              ...current,
              earlyAccessDrops: [...current.earlyAccessDrops, id],
            },
      );
    },
    [updateState],
  );

  const copyInvite = useCallback(() => {
    const inviteText =
      "Join my private Streetwear Club invite: https://t.me/streetwearclub_demo";

    void navigator.clipboard?.writeText(inviteText);

    updateState((current) => ({
      ...current,
      inviteCopied: true,
      referralCount: current.referralCount + 1,
      points: current.points + 50,
    }));
  }, [updateState]);

  const addMockInvite = useCallback(() => {
    updateState((current) => ({
      ...current,
      referralCount: current.referralCount + 1,
      points: current.points + 50,
    }));
  }, [updateState]);

  const resetDemoState = useCallback(() => {
    setState(initialState);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const value = useMemo<ClubStateContextValue>(
    () => ({
      ...state,
      hydrated,
      joinClub,
      completeQuiz,
      toggleMeetupInterest,
      toggleMeetupSave,
      toggleDropInterest,
      unlockEarlyAccess,
      copyInvite,
      addMockInvite,
      resetDemoState,
    }),
    [
      state,
      hydrated,
      joinClub,
      completeQuiz,
      toggleMeetupInterest,
      toggleMeetupSave,
      toggleDropInterest,
      unlockEarlyAccess,
      copyInvite,
      addMockInvite,
      resetDemoState,
    ],
  );

  return (
    <ClubStateContext.Provider value={value}>
      {children}
    </ClubStateContext.Provider>
  );
}

export function useClubState() {
  const context = useContext(ClubStateContext);

  if (!context) {
    throw new Error("useClubState must be used inside ClubStateProvider");
  }

  return context;
}
