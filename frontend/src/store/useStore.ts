import { create } from 'zustand';
import type { Dataset, AnalysisResult, ToastMessage, AppSettings } from '../types';

interface AppState {
  theme: 'light' | 'dark';
  datasets: Dataset[];
  analysisResults: AnalysisResult[];
  selectedDataset: Dataset | null;
  selectedAnalysis: AnalysisResult | null;
  toasts: ToastMessage[];
  isLoading: boolean;
  settings: AppSettings;

  setTheme: (theme: 'light' | 'dark') => void;
  setDatasets: (datasets: Dataset[]) => void;
  setAnalysisResults: (results: AnalysisResult[]) => void;
  setSelectedDataset: (dataset: Dataset | null) => void;
  setSelectedAnalysis: (analysis: AnalysisResult | null) => void;
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
  setLoading: (loading: boolean) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
}

const defaultSettings: AppSettings = {
  apiEndpoint: '',
  theme: { mode: 'light' },
  autoRefresh: false,
  refreshInterval: 30000,
};

export const useStore = create<AppState>((set) => ({
  theme: 'light',
  datasets: [],
  analysisResults: [],
  selectedDataset: null,
  selectedAnalysis: null,
  toasts: [],
  isLoading: false,
  settings: defaultSettings,

  setTheme: (theme) => {
    set({ theme });
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  },

  setDatasets: (datasets) => set({ datasets }),

  setAnalysisResults: (results) => set({ analysisResults: results }),

  setSelectedDataset: (dataset) => set({ selectedDataset: dataset }),

  setSelectedAnalysis: (analysis) => set({ selectedAnalysis: analysis }),

  addToast: (toast) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast = { ...toast, id };

    set((state) => ({
      toasts: [...state.toasts, newToast],
    }));

    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }));
    }, toast.duration || 5000);
  },

  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),

  setLoading: (loading) => set({ isLoading: loading }),

  updateSettings: (newSettings) =>
    set((state) => ({
      settings: { ...state.settings, ...newSettings },
    })),
}));
