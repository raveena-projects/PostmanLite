import { create } from "zustand";
import { ApiRequest, Collection } from "../types";

interface Tab { id: string; request: ApiRequest; }
interface State {
  token: string;
  collections: Collection[];
  tabs: Tab[];
  activeTabId: string | null;
  response: any;
  setToken: (t: string) => void;
  setCollections: (c: Collection[]) => void;
  openTab: (request: ApiRequest) => void;
  setActiveTab: (id: string) => void;
  goToNextTab: () => void;
  goToPrevTab: () => void;
  updateActiveRequest: (request: ApiRequest) => void;
  closeTab: (id: string) => void;
  setResponse: (r: any) => void;
}

export const useAppStore = create<State>((set, get) => ({
  token: localStorage.getItem("postman_lite_token") || "",
  collections: [],
  tabs: [],
  activeTabId: null,
  response: null,
  setToken: (token) => {
    localStorage.setItem("postman_lite_token", token);
    set({ token });
  },
  setCollections: (collections) => set({ collections }),
  openTab: (request) => set((s) => {
    const id = request._id || crypto.randomUUID();
    const exists = s.tabs.find((t) => t.id === id);
    if (exists) return { activeTabId: id };
    return { tabs: [...s.tabs, { id, request }], activeTabId: id };
  }),
  setActiveTab: (id) => set({ activeTabId: id }),
  goToNextTab: () => set((s) => {
    if (!s.tabs.length || !s.activeTabId) return {};
    const idx = s.tabs.findIndex((t) => t.id === s.activeTabId);
    if (idx < 0) return {};
    const next = (idx + 1) % s.tabs.length;
    return { activeTabId: s.tabs[next].id };
  }),
  goToPrevTab: () => set((s) => {
    if (!s.tabs.length || !s.activeTabId) return {};
    const idx = s.tabs.findIndex((t) => t.id === s.activeTabId);
    if (idx < 0) return {};
    const prev = (idx - 1 + s.tabs.length) % s.tabs.length;
    return { activeTabId: s.tabs[prev].id };
  }),
  updateActiveRequest: (request) => set((s) => ({ tabs: s.tabs.map((t) => t.id === s.activeTabId ? { ...t, request } : t) })),
  closeTab: (id) => set((s) => {
    const tabs = s.tabs.filter((t) => t.id !== id);
    const activeTabId = s.activeTabId === id ? (tabs[0]?.id || null) : s.activeTabId;
    return { tabs, activeTabId };
  }),
  setResponse: (response) => set({ response })
}));

export const getActiveRequest = (state: State) => state.tabs.find((t) => t.id === state.activeTabId)?.request || null;
