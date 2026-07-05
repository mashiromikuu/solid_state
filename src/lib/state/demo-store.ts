"use client";

import { create } from "zustand";
import type { UrlState } from "@/lib/url-state";

export interface DemoStoreState {
  demoId?: string;
  parameters: Record<string, number | string | boolean>;
  expandedSlots: Record<string, boolean>;
  selectedState?: string;
  setDemoId: (demoId: string) => void;
  setParameter: (key: string, value: number | string | boolean) => void;
  setSlotExpanded: (key: string, expanded: boolean) => void;
  setSelectedState: (selectedState?: string) => void;
  toUrlState: () => UrlState;
}

export const useDemoStore = create<DemoStoreState>((set, get) => ({
  parameters: {},
  expandedSlots: {},
  setDemoId: (demoId) => set({ demoId }),
  setParameter: (key, value) =>
    set((state) => ({
      parameters: { ...state.parameters, [key]: value }
    })),
  setSlotExpanded: (key, expanded) =>
    set((state) => ({
      expandedSlots: { ...state.expandedSlots, [key]: expanded }
    })),
  setSelectedState: (selectedState) => set({ selectedState }),
  toUrlState: () => {
    const state = get();
    return {
      demo: state.demoId,
      selected: state.selectedState,
      ...state.parameters,
      expanded: Object.entries(state.expandedSlots)
        .filter(([, expanded]) => expanded)
        .map(([key]) => key)
    };
  }
}));
