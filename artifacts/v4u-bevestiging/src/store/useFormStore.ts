import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Answer {
  selection?: string;
  notes?: string;
  textInput?: string | Record<string, string>;
}

interface FormState {
  answers: Record<string, Answer>;
  setAnswer: (id: string, answer: Partial<Answer>) => void;
  reset: () => void;
}

export const useFormStore = create<FormState>()(
  persist(
    (set) => ({
      answers: {},
      setAnswer: (id, answer) =>
        set((state) => ({
          answers: {
            ...state.answers,
            [id]: { ...state.answers[id], ...answer },
          },
        })),
      reset: () => set({ answers: {} }),
    }),
    {
      name: 'v4u-bevestiging-v1',
    }
  )
);
