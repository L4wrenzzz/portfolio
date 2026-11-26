import today480 from '../assets/screenshots/dahan-today-480.webp';
import today780 from '../assets/screenshots/dahan-today.webp';
import todayPng from '../assets/screenshots/dahan-today.png';

import heatmap480 from '../assets/screenshots/dahan-heatmap-480.webp';
import heatmap780 from '../assets/screenshots/dahan-heatmap.webp';
import heatmapPng from '../assets/screenshots/dahan-heatmap.png';

import settings480 from '../assets/screenshots/dahan-settings-480.webp';
import settings780 from '../assets/screenshots/dahan-settings.webp';
import settingsPng from '../assets/screenshots/dahan-settings.png';

export interface ScreenshotItem {
  id: 'today' | 'heatmap' | 'settings';
  label: string;
  caption: string;
  alt: string;
  webp480: string;
  webp780: string;
  pngFallback: string;
  width: number;
  height: number;
}

export interface BulletItem {
  title: string;
  detail: string;
}

export const PROFILE = {
  name: 'Jhon Lorrence Sangalang',
  tagline: '2nd-year IT student building fast, offline-first web and Android apps.',
  email: 'jhonlorrencesangalang06@gmail.com',
  githubUrl: 'https://github.com/L4wrenzzz',
  githubHandle: 'L4wrenzzz',
  location: 'Philippines',
  timeZone: 'Asia/Manila',
  utcOffsetLabel: 'UTC+8',
  availability:
    'Open to remote internships and part-time web or Android development work.',
} as const;

export const DAHAN = {
  name: 'Dahan',
  version: 'v0.1.0',
  platforms: 'Android & Web',
  summary:
    'A calm, offline-first habit and quitting tracker where every check-in stays on your device—no accounts, no trackers, and no internet connection required.',
  webDemoUrl: 'https://dahan-app.pages.dev/',
  apkDownloadUrl:
    'https://github.com/L4wrenzzz/dahan-releases/releases/download/v0.1.0/dahan-v0.1.0.apk',
  releasesUrl: 'https://github.com/L4wrenzzz/dahan-releases',
  screenshots: [
    {
      id: 'today',
      label: 'Today check-in',
      caption:
        'Today view with mascot check-in prompt, Habits/Quitting tabs, one-tap toggles, and per-habit streak counters.',
      alt: 'Dahan Today screen showing an illustrated bird mascot beside "Welcome back. No rush.", a segmented tab switch on "Habits (4)" next to "Quitting (2)", four habit cards with Drink water and Morning stretch checked in sage green, and a bottom-right plus button.',
      webp480: today480,
      webp780: today780,
      pngFallback: todayPng,
      width: 780,
      height: 1688,
    },
    {
      id: 'heatmap',
      label: '30-day grid',
      caption:
        'Habit detail screen displaying streak metrics and an interactive 30-day completion grid.',
      alt: 'Dahan habit detail screen for Morning stretch displaying current streak 6, best streak 7, 22 total completions, and an interactive 30-day calendar grid with completed dates marked in sage green.',
      webp480: heatmap480,
      webp780: heatmap780,
      pngFallback: heatmapPng,
      width: 780,
      height: 1688,
    },
    {
      id: 'settings',
      label: 'Local backup',
      caption:
        'Settings screen with mascot tone selection and local JSON export/import backup controls.',
      alt: 'Dahan Settings screen featuring a Mascot tone selector set to Cozy, Export data and Import data buttons for local JSON backups, and an About card stating offline-only storage and Version 0.1.0.',
      webp480: settings480,
      webp780: settings780,
      pngFallback: settingsPng,
      width: 780,
      height: 1688,
    },
  ] satisfies ScreenshotItem[],
  engineeringNotes: [
    {
      title: 'Offline-first IndexedDB (Dexie) with atomic JSON backups',
      detail:
        'Stores habits and check-ins locally with versioned schema migrations and validated full-snapshot JSON export and import.',
    },
    {
      title: 'Custom UTC+8 local-date helpers',
      detail:
        'Avoids UTC midnight drift from toISOString() so daily check-ins, streaks, and 30-day grids stay accurate across timezones.',
    },
    {
      title: '218+ Vitest unit tests',
      detail:
        'Covers streak math, quitting timers, date boundaries, schema migrations, and JSON backup restore paths before release.',
    },
    {
      title: 'Android 16 edge-to-edge & WCAG AA accessibility',
      detail:
        'Handles modern Android system bar insets cleanly with verified color contrast, keyboard navigation, and comfortable tap targets.',
    },
  ] satisfies BulletItem[],
} as const;

export const HOW_I_BUILD: readonly BulletItem[] = [
  {
    title: 'Test core logic before shipping',
    detail:
      'Write unit tests around tricky state transitions, date boundaries, and data migrations before calling a feature done.',
  },
  {
    title: 'Verify against official docs, never guess',
    detail:
      'Read primary platform and library documentation first instead of shipping stale workarounds or unverified assumptions.',
  },
  {
    title: 'Small, traceable Git commits',
    detail:
      'Break work into clean, reviewable checkpoints so every change is straightforward to inspect, debug, or revert.',
  },
] as const;
