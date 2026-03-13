import { create } from 'zustand';

const useCompareStore = create((set) => ({
  sneakers: [],
  addSneaker: (sneaker) => set((state) => {
    if (state.sneakers.length < 3 && !state.sneakers.find(s => s._id === sneaker._id)) {
      return { sneakers: [...state.sneakers, sneaker] };
    }
    return state;
  }),
  removeSneaker: (id) => set((state) => ({
    sneakers: state.sneakers.filter(s => s._id !== id)
  })),
  clearCompare: () => set({ sneakers: [] }),
}));

export default useCompareStore;
