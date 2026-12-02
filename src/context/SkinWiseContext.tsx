/* ==========================================================================
   SKINWISE — GLOBAL STATE MANAGEMENT (React Context + localStorage Sync)
   ========================================================================== */

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  ActiveRoutine,
  Appointment,
  DigitalPrescription,
  JournalLog,
  PantryItem,
  RoutineStep,
  SkinWisePersistedState,
  UserProfile,
} from '../types/skinwise';
import {
  buildPrescriptionRoutine,
  calculatePAOStatus,
  generateRoutine,
} from '../utils/skinwiseEngine';

export const STORAGE_KEY = 'skinwise_studio_state_v2';

function daysAgoISO(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().split('T')[0];
}

export function createDefaultState(): SkinWisePersistedState {
  const defaultProfile: UserProfile = {
    skinType: 'Combination',
    texture: 'Bumpy / Closed Comedones',
    barrier: 'Compromised / Dehydrated',
    concerns: ['Acne & Blemishes', 'Hyperpigmentation'],
    sensitivity: 'Moderate',
    allergies: ['Synthetic Fragrance', 'Essential Oils'],
    uv: 'Moderate (1-2 hrs daily)',
    climate: 'Arid / Dry Air',
    stress: 'Moderate Stress',
    sleep: '6 - 7 Hours',
    budget: 'Mid ($$)',
    ethos: ['Fragrance-Free', 'Cruelty-Free'],
  };

  return {
    userProfile: defaultProfile,
    activeRoutine: generateRoutine(defaultProfile),
    pantryShelf: [
      {
        id: 'pantry-1',
        name: 'SkinCeuticals C E Ferulic',
        brand: 'SkinCeuticals',
        category: 'Serum',
        openedDate: daysAgoISO(74), // ~16 days left on 3M PAO -> live warning!
        paoMonths: 3,
      },
      {
        id: 'pantry-2',
        name: 'CeraVe Hydrating Facial Cleanser',
        brand: 'CeraVe',
        category: 'Cleanser',
        openedDate: daysAgoISO(120),
        paoMonths: 12,
      },
      {
        id: 'pantry-3',
        name: "Paula's Choice 2% BHA Liquid Exfoliant",
        brand: "Paula's Choice",
        category: 'Exfoliant',
        openedDate: daysAgoISO(95),
        paoMonths: 12,
      },
      {
        id: 'pantry-4',
        name: 'La Roche-Posay Anthelios Mineral SPF 50',
        brand: 'La Roche-Posay',
        category: 'SPF',
        openedDate: daysAgoISO(40),
        paoMonths: 6,
      },
    ],
    journalLogs: [
      {
        id: 'log-1',
        week: 'Week 1',
        date: daysAgoISO(21),
        acneScore: 6,
        rednessScore: 7,
        hydrationScore: 4,
        notes: 'Initial baseline evaluation. Barrier stung upon applying glycolic acid.',
      },
      {
        id: 'log-2',
        week: 'Week 2',
        date: daysAgoISO(14),
        acneScore: 4,
        rednessScore: 5,
        hydrationScore: 6,
        notes: 'Switched to fragrance-free Ceramide cleanser and paused direct acids.',
      },
      {
        id: 'log-3',
        week: 'Week 3',
        date: daysAgoISO(7),
        acneScore: 3,
        rednessScore: 4,
        hydrationScore: 7,
        notes: 'Added Niacinamide + Ceramide buffer. Redness visibly calmed.',
      },
      {
        id: 'log-4',
        week: 'Week 4',
        date: daysAgoISO(0),
        acneScore: 2,
        rednessScore: 3,
        hydrationScore: 8,
        notes: 'Barrier resilience significantly improved; zero post-cleanse tightness.',
      },
    ],
    appointments: [],
  };
}

function loadStateFromStorage(): SkinWisePersistedState {
  if (typeof window === 'undefined') return createDefaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<SkinWisePersistedState>;
    const defaults = createDefaultState();
    const userProfile = parsed.userProfile
      ? { ...defaults.userProfile, ...parsed.userProfile }
      : defaults.userProfile;

    return {
      userProfile,
      activeRoutine:
        parsed.activeRoutine && Array.isArray(parsed.activeRoutine.am) && Array.isArray(parsed.activeRoutine.pm)
          ? parsed.activeRoutine
          : generateRoutine(userProfile),
      pantryShelf: Array.isArray(parsed.pantryShelf) ? parsed.pantryShelf : defaults.pantryShelf,
      journalLogs: Array.isArray(parsed.journalLogs) ? parsed.journalLogs : defaults.journalLogs,
      appointments: Array.isArray(parsed.appointments) ? parsed.appointments : defaults.appointments,
    };
  } catch {
    return createDefaultState();
  }
}

export interface SkinWiseContextValue {
  userProfile: UserProfile;
  activeRoutine: ActiveRoutine;
  pantryShelf: PantryItem[];
  journalLogs: JournalLog[];
  appointments: Appointment[];

  updateUserProfile: (patch: Partial<UserProfile>) => void;
  completeDiagnosticQuiz: (profile: UserProfile) => ActiveRoutine;
  regenerateRoutine: () => ActiveRoutine;
  addStepToRoutine: (period: 'am' | 'pm', step: Omit<RoutineStep, 'id' | 'order'>) => void;
  removeStepFromRoutine: (period: 'am' | 'pm', stepId: string) => void;
  syncPrescriptionToRoutine: (rx: DigitalPrescription, appointmentId?: string) => void;
  revertToBaselineRoutine: () => void;

  addPantryItem: (item: Omit<PantryItem, 'id'>) => void;
  removePantryItem: (id: string) => void;
  getExpiringPantryCount: () => number;

  addJournalLog: (entry: Omit<JournalLog, 'id' | 'date'> & { date?: string }) => void;
  deleteJournalLog: (id: string) => void;

  bookAppointment: (appt: Omit<Appointment, 'id' | 'createdAt'>) => Appointment;
  completeAppointmentWithRx: (appointmentId: string, durationSeconds: number, rx: DigitalPrescription) => void;

  resetDemoData: () => void;
}

const SkinWiseContext = createContext<SkinWiseContextValue | undefined>(undefined);

export const SkinWiseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<SkinWisePersistedState>(() => loadStateFromStorage());

  // Automatically persist every state update to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error('SkinWiseContext localStorage sync error:', err);
    }
  }, [state]);

  const updateUserProfile = useCallback((patch: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      userProfile: { ...prev.userProfile, ...patch },
    }));
  }, []);

  const completeDiagnosticQuiz = useCallback((profile: UserProfile): ActiveRoutine => {
    const finalizedProfile: UserProfile = {
      ...profile,
      completedAt: new Date().toISOString(),
    };
    const generated = generateRoutine(finalizedProfile);
    setState((prev) => ({
      ...prev,
      userProfile: finalizedProfile,
      activeRoutine: generated,
    }));
    return generated;
  }, []);

  const regenerateRoutine = useCallback((): ActiveRoutine => {
    let generated!: ActiveRoutine;
    setState((prev) => {
      generated = generateRoutine(prev.userProfile);
      return { ...prev, activeRoutine: generated };
    });
    return generated;
  }, []);

  const addStepToRoutine = useCallback(
    (period: 'am' | 'pm', step: Omit<RoutineStep, 'id' | 'order'>) => {
      setState((prev) => {
        const list = prev.activeRoutine[period];
        const nextStep: RoutineStep = {
          ...step,
          id: `${period}-custom-${Date.now()}`,
          order: String(list.length + 1).padStart(2, '0'),
        };
        return {
          ...prev,
          activeRoutine: {
            ...prev.activeRoutine,
            [period]: [...list, nextStep],
          },
        };
      });
    },
    []
  );

  const removeStepFromRoutine = useCallback((period: 'am' | 'pm', stepId: string) => {
    setState((prev) => {
      const updated = prev.activeRoutine[period]
        .filter((s) => s.id !== stepId)
        .map((s, idx) => ({ ...s, order: String(idx + 1).padStart(2, '0') }));
      return {
        ...prev,
        activeRoutine: {
          ...prev.activeRoutine,
          [period]: updated,
        },
      };
    });
  }, []);

  const syncPrescriptionToRoutine = useCallback(
    (rx: DigitalPrescription, appointmentId?: string) => {
      const rxRoutine = buildPrescriptionRoutine(rx);
      setState((prev) => ({
        ...prev,
        activeRoutine: rxRoutine,
        appointments: prev.appointments.map((appt) =>
          (appointmentId && appt.id === appointmentId) || appt.prescription?.id === rx.id
            ? {
                ...appt,
                prescription: { ...rx, syncedToRoutine: true },
              }
            : appt
        ),
      }));
    },
    []
  );

  const revertToBaselineRoutine = useCallback(() => {
    setState((prev) => ({
      ...prev,
      activeRoutine: generateRoutine(prev.userProfile),
    }));
  }, []);

  const addPantryItem = useCallback((item: Omit<PantryItem, 'id'>) => {
    setState((prev) => ({
      ...prev,
      pantryShelf: [
        {
          ...item,
          id: `pantry-${Date.now()}`,
        },
        ...prev.pantryShelf,
      ],
    }));
  }, []);

  const removePantryItem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      pantryShelf: prev.pantryShelf.filter((item) => item.id !== id),
    }));
  }, []);

  const getExpiringPantryCount = useCallback((): number => {
    return state.pantryShelf.filter((item) => {
      const pao = calculatePAOStatus(item.openedDate, item.paoMonths);
      return pao.status === 'warn' || pao.status === 'expired';
    }).length;
  }, [state.pantryShelf]);

  const addJournalLog = useCallback(
    (entry: Omit<JournalLog, 'id' | 'date'> & { date?: string }) => {
      const log: JournalLog = {
        ...entry,
        id: `log-${Date.now()}`,
        date: entry.date || new Date().toISOString().split('T')[0],
      };
      setState((prev) => ({
        ...prev,
        journalLogs: [...prev.journalLogs, log],
      }));
    },
    []
  );

  const deleteJournalLog = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      journalLogs: prev.journalLogs.filter((l) => l.id !== id),
    }));
  }, []);

  const bookAppointment = useCallback((appt: Omit<Appointment, 'id' | 'createdAt'>): Appointment => {
    const created: Appointment = {
      ...appt,
      id: `appt-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      appointments: [created, ...prev.appointments],
    }));
    return created;
  }, []);

  const completeAppointmentWithRx = useCallback(
    (appointmentId: string, durationSeconds: number, rx: DigitalPrescription) => {
      setState((prev) => {
        const exists = prev.appointments.some((a) => a.id === appointmentId);
        if (exists) {
          return {
            ...prev,
            appointments: prev.appointments.map((a) =>
              a.id === appointmentId
                ? { ...a, status: 'completed', durationSeconds, prescription: rx }
                : a
            ),
          };
        }
        return {
          ...prev,
          appointments: [
            {
              id: appointmentId,
              doctorId: rx.doctorId,
              doctorName: rx.doctorName,
              date: new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
              timeSlot: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              chiefComplaint: 'Live Clinical Video Consultation',
              status: 'completed',
              durationSeconds,
              createdAt: new Date().toISOString(),
              prescription: rx,
            },
            ...prev.appointments,
          ],
        };
      });
    },
    []
  );

  const resetDemoData = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setState(createDefaultState());
  }, []);

  const value = useMemo<SkinWiseContextValue>(
    () => ({
      userProfile: state.userProfile,
      activeRoutine: state.activeRoutine,
      pantryShelf: state.pantryShelf,
      journalLogs: state.journalLogs,
      appointments: state.appointments,
      updateUserProfile,
      completeDiagnosticQuiz,
      regenerateRoutine,
      addStepToRoutine,
      removeStepFromRoutine,
      syncPrescriptionToRoutine,
      revertToBaselineRoutine,
      addPantryItem,
      removePantryItem,
      getExpiringPantryCount,
      addJournalLog,
      deleteJournalLog,
      bookAppointment,
      completeAppointmentWithRx,
      resetDemoData,
    }),
    [
      state,
      updateUserProfile,
      completeDiagnosticQuiz,
      regenerateRoutine,
      addStepToRoutine,
      removeStepFromRoutine,
      syncPrescriptionToRoutine,
      revertToBaselineRoutine,
      addPantryItem,
      removePantryItem,
      getExpiringPantryCount,
      addJournalLog,
      deleteJournalLog,
      bookAppointment,
      completeAppointmentWithRx,
      resetDemoData,
    ]
  );

  return <SkinWiseContext.Provider value={value}>{children}</SkinWiseContext.Provider>;
};

export function useSkinWise(): SkinWiseContextValue {
  const ctx = useContext(SkinWiseContext);
  if (!ctx) {
    throw new Error('useSkinWise must be used within a SkinWiseProvider');
  }
  return ctx;
}
