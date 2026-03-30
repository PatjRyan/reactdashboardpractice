import { create } from 'zustand';
import type { Layout } from 'react-grid-layout';
import type { Widget } from '../types/dashboard';

interface DashboardStore {
  widgets: Widget[];
  backgroundUrl: string;
  showDeleteConfirmation: boolean;
  updateLayout: (newLayout: Layout) => void;
  addWidget: (widget: Widget) => void;
  removeWidget: (id: string) => void;
  setBackgroundUrl: (url: string) => void;
  setWidgets: (widgets: Widget[]) => void;
  setShowDeleteConfirmation: (show: boolean) => void;
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  widgets: [],
  backgroundUrl: '',
  showDeleteConfirmation: true,
  setWidgets: (widgets) => set({ widgets }),
  setShowDeleteConfirmation: (show) => set({ showDeleteConfirmation: show }),
  updateLayout: (newLayout) => set((state) => {
    const layoutMap = new Map(newLayout.map(l => [l.i, l]));
    
    let hasChanged = false;
    const updatedWidgets = state.widgets.map(widget => {
      const newL = layoutMap.get(widget.id);
      if (!newL) return widget;
      
      if (
        newL.x === widget.layout.x &&
        newL.y === widget.layout.y &&
        newL.w === widget.layout.w &&
        newL.h === widget.layout.h
      ) {
        return widget;
      }

      hasChanged = true;
      return {
        ...widget,
        layout: { ...widget.layout, ...newL }
      };
    });

    return hasChanged ? { widgets: updatedWidgets } : state;
  }),
  addWidget: (widget) => set((state) => ({
    widgets: [...state.widgets, widget]
  })),
  removeWidget: (id) => set((state) => ({
    widgets: state.widgets.filter((w) => w.id !== id)
  })),
  setBackgroundUrl: (url) => set({ backgroundUrl: url }),
}));
