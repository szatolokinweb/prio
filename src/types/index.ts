export interface Item {
  id: string;
  text: string;
  rating: number;
  comparisonsCount: number;
  lastComparedAt?: number;
}

export interface Comparison {
  id: string;
  itemAId: string;
  itemBId: string;
  result?: 'A' | 'B' | 'skip';
  timestamp: number;
}

export interface AppState {
  items: Item[];
  comparisons: Comparison[];
  settings: {
    autoSort: boolean;
  };
}

export const DEFAULT_APP_STATE: AppState = {
  items: [],
  comparisons: [],
  settings: {
    autoSort: true,
  },
};
