import { create } from 'zustand';
import type { Household, HouseholdMember } from '../types';

interface HouseholdState {
  households: Household[];
  activeHousehold: Household | null;
  setActiveHousehold: (household: Household | null) => void;
  addHousehold: (household: Household) => void;
  updateHousehold: (id: string, data: Partial<Household>) => void;
}

const MOCK_HOUSEHOLD: Household = {
  id: 'house-1',
  name: 'Appartamento Via Roma',
  currency: '€',
  createdByUserId: 'user-1',
  members: [
    { userId: 'user-1', fullName: 'Tu', role: 'admin', status: 'active' },
    { userId: 'user-2', fullName: 'Marco', role: 'member', status: 'active' },
    { userId: 'user-3', fullName: 'Giulia', role: 'member', status: 'active' },
  ],
};

export const useHouseholdStore = create<HouseholdState>((set) => ({
  households: [MOCK_HOUSEHOLD],
  activeHousehold: MOCK_HOUSEHOLD,
  setActiveHousehold: (household) => set({ activeHousehold: household }),
  addHousehold: (household) =>
    set((state) => ({ households: [...state.households, household] })),
  updateHousehold: (id, data) =>
    set((state) => ({
      households: state.households.map((h) => (h.id === id ? { ...h, ...data } : h)),
      activeHousehold:
        state.activeHousehold?.id === id
          ? { ...state.activeHousehold, ...data }
          : state.activeHousehold,
    })),
}));
