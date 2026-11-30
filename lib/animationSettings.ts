export const LOADING_GADGETS = [
  { id: 'laptop', label: 'Laptop', icon: '💻' },
  { id: 'desktop', label: 'Desktop PC', icon: '🖥️' },
  { id: 'monitor', label: 'Monitor', icon: '🖥️' },
  { id: 'keyboard', label: 'Keyboard', icon: '⌨️' },
  { id: 'mouse', label: 'Mouse', icon: '🖱️' },
  { id: 'phone', label: 'Smartphone', icon: '📱' },
  { id: 'headphones', label: 'Headphones', icon: '🎧' },
] as const;

export type LoadingGadgetId = (typeof LOADING_GADGETS)[number]['id'];
export type LoadingGadgetMode = 'all' | 'single';
