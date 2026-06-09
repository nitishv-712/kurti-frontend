import { create } from 'zustand';

interface SearchState {
  isOpen: boolean;
  query: string;
  recentSearches: string[];
  
  openSearch: () => void;
  closeSearch: () => void;
  toggleSearch: () => void;
  setQuery: (query: string) => void;
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
}

export const useSearchStore = create<SearchState>()((set, get) => ({
  isOpen: false,
  query: '',
  recentSearches: typeof window !== 'undefined'
    ? JSON.parse(localStorage.getItem('kurti-pajama-recent-searches') || '[]')
    : [],

  openSearch: () => set({ isOpen: true }),
  closeSearch: () => set({ isOpen: false, query: '' }),
  toggleSearch: () => set({ isOpen: !get().isOpen }),
  setQuery: (query) => set({ query }),

  addRecentSearch: (query) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    
    const recent = get().recentSearches.filter((s) => s !== trimmed);
    const updated = [trimmed, ...recent].slice(0, 8);
    
    set({ recentSearches: updated });
    if (typeof window !== 'undefined') {
      localStorage.setItem('kurti-pajama-recent-searches', JSON.stringify(updated));
    }
  },

  clearRecentSearches: () => {
    set({ recentSearches: [] });
    if (typeof window !== 'undefined') {
      localStorage.removeItem('kurti-pajama-recent-searches');
    }
  },
}));
