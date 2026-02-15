import React from 'react';

export const COLORS = {
  green: '#10b981', // emerald-500
  red: '#f43f5e',   // rose-500
  violet: '#8b5cf6',// violet-500
  silver: '#e5e7eb', // gray-200
  dark: '#050505',
  panel: '#121212'
};

export const LOGO_VARIANTS = {
  default: 'text-2xl',
  large: 'text-4xl',
  small: 'text-lg'
};

export const GAME_MODES = [
  { id: '30s', label: 'Parity 30s', active: true },
  { id: '1m', label: 'Sapre 1m', active: false },
  { id: '3m', label: 'Bcone 3m', active: false },
];

export const NUMBER_COLORS: Record<number, string[]> = {
  0: ['red', 'violet'],
  1: ['green'],
  2: ['red'],
  3: ['green'],
  4: ['red'],
  5: ['green', 'violet'],
  6: ['red'],
  7: ['green'],
  8: ['red'],
  9: ['green'],
};
