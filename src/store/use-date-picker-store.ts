// stores/useDatePickerStore.ts
import { create } from 'zustand';

interface DatePickerState {
  isOpen: boolean;
  selected: Date | undefined;
  minDate: Date | undefined;
  maxDate: Date | undefined;
  mode: 'date' | 'time';

  // Actions
  setDate: (date: Date | undefined) => void;
  setIsOpen: (isOpen: boolean) => void;
  setMode: (mode: 'date' | 'time') => void;
  setMinDate: (date: Date | undefined) => void;
  setMaxDate: (date: Date | undefined) => void;

  // Computed values
  get highlightedDays(): Date[];
}

export const useDatePickerStore = create<DatePickerState>((set, get) => ({
  isOpen: false,
  selected: undefined,
  minDate: undefined,
  maxDate: undefined,
  mode: 'date',

  setDate: (date) => set({ selected: date }),
  setIsOpen: (isOpen) => set({ isOpen }),
  setMode: (mode) => set({ mode }),
  setMinDate: (date) => set({ minDate: date }),
  setMaxDate: (date) => set({ maxDate: date }),

  // Get the next 4 days for the highlighted days view
  get highlightedDays() {
    const today = new Date();
    return Array.from({ length: 4 }, (_, i) => {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      return date;
    });
  },
}));
