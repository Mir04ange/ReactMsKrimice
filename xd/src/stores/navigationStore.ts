import { create } from 'zustand'

type NavigationState = {
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
  toggleMenu: () => void
}

export const useNavigationStore = create<NavigationState>((set) => ({
  menuOpen: false,
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  toggleMenu: () => set((state) => ({ menuOpen: !state.menuOpen })),
}))
