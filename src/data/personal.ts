// Personal page ("Application notes"): music, now, workbench, hobbies.

export const now = {
  updated: '2026-12-11',
  items: [
    'Building cellular-IoT products at AIOServices.',
    'Researching visual SLAM and 3D Gaussian Splatting on edge hardware.',
    'TODO: what you are learning, reading or making this month.',
  ],
};

export const music = {
  intro: 'TODO: a line about your music: genre, instruments, what you are working on.',
  // Each release: embed is optional (SoundCloud / Spotify / YouTube embed URL).
  releases: [] as { title: string; date: string; link?: string; embed?: string; note?: string }[],
};

export const workbench = [
  { group: 'Dev boards', items: ['TODO: e.g. Qualcomm RB3 Gen 2', 'TODO: Quectel EVB'] },
  { group: 'Instruments', items: ['TODO: oscilloscope', 'TODO: logic analyzer'] },
  { group: 'Audio', items: ['TODO: interface', 'Re-amped vintage studio monitors'] },
  { group: 'Software', items: ['Neovim / VS Code', 'Claude Code', 'TODO'] },
];

export const hobbies = [
  { title: 'Audio & speakers', text: 'TODO: re-amping old studio monitors, tinkering with speakers and recording setups.' },
  { title: 'Travel & Japan', text: 'TODO: trips, tech expos, learning Japanese.' },
  { title: 'Video', text: 'TODO: what your YouTube channel covers.' },
];
