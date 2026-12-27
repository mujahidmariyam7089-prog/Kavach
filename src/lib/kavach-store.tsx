"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  COVER_TIERS,
  computeProtection,
  DEFAULT_SIMULATOR_INPUTS,
  INITIAL_LIFE_EVENTS,
  INITIAL_SCORE_TASKS,
  type CoverTier,
  type LifeEventItem,
  type ScoreTask,
  type SimulatorInputs,
} from "./kavach-math";

interface KavachState {
  inputs: SimulatorInputs;
  selectedTierId: CoverTier["id"] | null;
  policyActive: boolean;
  baselineScoreBeforeBuy: number | null;
  lifeEvents: LifeEventItem[];
  scoreTasks: ScoreTask[];
  extraStepUpCover: number;
  extraStepUpPremium: number;
  upiHandle: string;
}

const STORAGE_KEY = "kavach_prototype_state_v1";

const DEFAULT_STATE: KavachState = {
  inputs: DEFAULT_SIMULATOR_INPUTS,
  selectedTierId: null,
  policyActive: false,
  baselineScoreBeforeBuy: null,
  lifeEvents: INITIAL_LIFE_EVENTS,
  scoreTasks: INITIAL_SCORE_TASKS,
  extraStepUpCover: 0,
  extraStepUpPremium: 0,
  upiHandle: "aarav@okbank",
};

interface KavachContextValue extends KavachState {
  hydrated: boolean;
  selectedTier: CoverTier | null;
  activeCoverAmount: number;
  activeMonthlyPremium: number;
  metrics: ReturnType<typeof computeProtection>;
  updateInputs: (patch: Partial<SimulatorInputs>) => void;
  setUpiHandle: (handle: string) => void;
  activateStarterCover: (tierId: CoverTier["id"]) => void;
  acceptLifeEventStepUp: (eventId: string) => void;
  toggleScoreTask: (taskId: string) => void;
  resetPrototype: () => void;
}

const KavachContext = createContext<KavachContextValue | null>(null);

export function KavachProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<KavachState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<KavachState>;
        setState({
          ...DEFAULT_STATE,
          ...parsed,
          inputs: {
            ...DEFAULT_SIMULATOR_INPUTS,
            ...(parsed.inputs ?? {}),
          },
          lifeEvents: Array.isArray(parsed.lifeEvents) ? parsed.lifeEvents : INITIAL_LIFE_EVENTS,
          scoreTasks: Array.isArray(parsed.scoreTasks) ? parsed.scoreTasks : INITIAL_SCORE_TASKS,
        });
      }
    } catch {
      // ignore corrupted storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state, hydrated]);

  const selectedTier = useMemo(
    () => COVER_TIERS.find((t) => t.id === state.selectedTierId) ?? null,
    [state.selectedTierId]
  );

  const activeCoverAmount = useMemo(() => {
    if (!state.policyActive || !selectedTier) return 0;
    return selectedTier.coverAmount + state.extraStepUpCover;
  }, [state.policyActive, selectedTier, state.extraStepUpCover]);

  const activeMonthlyPremium = useMemo(() => {
    if (!state.policyActive || !selectedTier) return 0;
    return selectedTier.monthlyPremium + state.extraStepUpPremium;
  }, [state.policyActive, selectedTier, state.extraStepUpPremium]);

  const taskBonusPoints = useMemo(
    () => state.scoreTasks.filter((t) => t.completed).reduce((sum, t) => sum + t.points, 0),
    [state.scoreTasks]
  );

  const metrics = useMemo(
    () => computeProtection(state.inputs, activeCoverAmount, taskBonusPoints),
    [state.inputs, activeCoverAmount, taskBonusPoints]
  );

  const updateInputs = (patch: Partial<SimulatorInputs>) => {
    setState((prev) => ({
      ...prev,
      inputs: {
        ...prev.inputs,
        ...patch,
      },
    }));
  };

  const setUpiHandle = (upiHandle: string) => {
    setState((prev) => ({ ...prev, upiHandle }));
  };

  const activateStarterCover = (tierId: CoverTier["id"]) => {
    const before = computeProtection(state.inputs, 0, taskBonusPoints).protectionScore;
    setState((prev) => ({
      ...prev,
      selectedTierId: tierId,
      policyActive: true,
      baselineScoreBeforeBuy: prev.baselineScoreBeforeBuy ?? before,
    }));
  };

  const acceptLifeEventStepUp = (eventId: string) => {
    setState((prev) => {
      const target = prev.lifeEvents.find((e) => e.id === eventId);
      if (!target || target.status === "completed") return prev;

      const updatedEvents = prev.lifeEvents.map((e, idx, arr) => {
        if (e.id === eventId) return { ...e, status: "completed" as const };
        const justCompletedIdx = arr.findIndex((item) => item.id === eventId);
        if (idx === justCompletedIdx + 1 && e.status === "upcoming") {
          return { ...e, status: "ready" as const };
        }
        return e;
      });

      const baseTierId = prev.selectedTierId ?? "steady";

      return {
        ...prev,
        policyActive: true,
        selectedTierId: baseTierId,
        extraStepUpCover: prev.extraStepUpCover + target.coverIncrease,
        extraStepUpPremium: prev.extraStepUpPremium + target.premiumIncrease,
        lifeEvents: updatedEvents,
      };
    });
  };

  const toggleScoreTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      scoreTasks: prev.scoreTasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    }));
  };

  const resetPrototype = () => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <KavachContext.Provider
      value={{
        ...state,
        hydrated,
        selectedTier,
        activeCoverAmount,
        activeMonthlyPremium,
        metrics,
        updateInputs,
        setUpiHandle,
        activateStarterCover,
        acceptLifeEventStepUp,
        toggleScoreTask,
        resetPrototype,
      }}
    >
      {children}
    </KavachContext.Provider>
  );
}

export function useKavach() {
  const ctx = useContext(KavachContext);
  if (!ctx) throw new Error("useKavach must be used within KavachProvider");
  return ctx;
}
