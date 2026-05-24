import { create } from 'zustand';

export type ZoneType = 'hall1' | 'hall2' | 'hall3' | 'seminar' | 'buyer-seller';

interface ExhibitionState {
  currentZone: ZoneType;
  setCurrentZone: (zone: ZoneType) => void;
  selectedBuilding: string | null;
  selectedBuildingPos: [number, number, number] | null;
  setSelectedBuilding: (id: string | null, pos?: [number, number, number] | null) => void;
  isOnline: boolean;
  toggleOnline: () => void;
  resetView: () => void;
  cameraPosition: [number, number, number];
  setCameraPosition: (pos: [number, number, number]) => void;
  transitioning: boolean;
  setTransitioning: (val: boolean) => void;
}

export const useExhibitionStore = create<ExhibitionState>((set) => ({
  currentZone: 'hall2',
  setCurrentZone: (zone) => set({ currentZone: zone }),
  selectedBuilding: null,
  selectedBuildingPos: null,
  setSelectedBuilding: (id, pos = null) => set({ selectedBuilding: id, selectedBuildingPos: pos }),
  isOnline: true,
  toggleOnline: () => set((state) => ({ isOnline: !state.isOnline })),
  resetView: () => set({ cameraPosition: [22, 8, 22], selectedBuilding: null, selectedBuildingPos: null }),
  cameraPosition: [22, 8, 22],
  setCameraPosition: (pos) => set({ cameraPosition: pos }),
  transitioning: false,
  setTransitioning: (val) => set({ transitioning: val }),
}));
