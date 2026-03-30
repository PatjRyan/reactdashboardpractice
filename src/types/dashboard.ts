import type { LayoutItem } from 'react-grid-layout';

export interface WidgetLayout extends LayoutItem {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Widget {
  id: string;
  type: string;
  layout: WidgetLayout;
}
