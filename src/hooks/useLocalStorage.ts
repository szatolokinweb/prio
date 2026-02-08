import { useState, useEffect, useCallback } from 'react';
import type { AppState } from '../types';
import { DEFAULT_APP_STATE } from '../types';

const STORAGE_KEY = 'prio-app-state';

function loadFromStorage(): AppState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as AppState;
      return {
        ...DEFAULT_APP_STATE,
        ...parsed,
        items: parsed.items ?? [],
        comparisons: parsed.comparisons ?? [],
        settings: { ...DEFAULT_APP_STATE.settings, ...parsed.settings },
      };
    }
  } catch (e) {
    console.error('Failed to load from localStorage:', e);
  }
  return DEFAULT_APP_STATE;
}

function saveToStorage(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
}

export function useLocalStorage() {
  const [state, setState] = useState<AppState>(loadFromStorage);

  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  const updateState = useCallback((updater: (prev: AppState) => AppState) => {
    setState(updater);
  }, []);

  const resetHistory = useCallback(() => {
    setState((prev) => ({
      ...prev,
      items: prev.items.map((item) => ({
        ...item,
        rating: 0,
        comparisonsCount: 0,
        lastComparedAt: undefined,
      })),
      comparisons: [],
    }));
  }, []);

  const exportData = useCallback((): string => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importData = useCallback((json: string): boolean => {
    try {
      const parsed = JSON.parse(json) as AppState;
      if (parsed.items && Array.isArray(parsed.items)) {
        setState({
          items: parsed.items,
          comparisons: parsed.comparisons ?? [],
          settings: { ...DEFAULT_APP_STATE.settings, ...parsed.settings },
        });
        return true;
      }
    } catch (e) {
      console.error('Failed to import:', e);
    }
    return false;
  }, []);

  return { state, setState: updateState, resetHistory, exportData, importData };
}
