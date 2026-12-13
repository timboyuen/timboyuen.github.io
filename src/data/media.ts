// Pictures and clips: captions and where they appear.
// Originals live in media/<album>/ (drop new ones there). An item's id is "<album>/<file name without extension>",
// lower-case with dashes, e.g. media/tiltfive/Sport Total.gif -> "tiltfive/sport-total".
// Anything in media/ shows up in the Personal page photo collection automatically; the lists below pick
// where else it appears. An id that has no file yet is simply skipped.
import generated from './generated/media.json';

export type MediaItem = {
  id: string; album: string; type: 'image' | 'video';
  src: string; poster?: string; thumb: string; width: number; height: number;
  caption: string;
};

export const captions: Record<string, string> = {
  'mixcast/mixcast-highlights': 'MixCast mixed-reality capture: a VR player composited into the game in real time',
  'tiltfive/battle-map-studio-finger-tracking': 'Battle Map Studio on a Tilt Five AR board: hex-map tabletop with finger tracking',
  'tiltfive/sporttotal-soccer': 'Live soccer match mirrored onto a Tilt Five AR game board, made with MixCast',
  'tiltfive/tilt-five-3d-terrain': 'Tilt Five AR glasses with a 3D terrain on the game board, captured with MixCast',
  'stormhacks2026/hardware-hack-pixel-sword': 'StormHacks 2026: a team’s hardware hack, a pixel-art sword motion controller',
  'stormhacks2026/judging-hall': 'StormHacks 2026 judging hall, SFU Burnaby',
  'stormhacks2026/sfu-burnaby-view': 'Between judging rounds at SFU Burnaby',
};

export const albums: Record<string, string> = {
  mixcast: 'MixCast (Blueprint Reality)',
  tiltfive: 'MixCast × Tilt Five AR',
  stormhacks2026: 'StormHacks 2026',
};

/** Overview page: the tiles beside the headshot (first 6 shown). */
export const heroIds = [
  'tiltfive/battle-map-studio-finger-tracking',
  'stormhacks2026/hardware-hack-pixel-sword',
  'mixcast/mixcast-highlights',
  'tiltfive/sporttotal-soccer',
  'stormhacks2026/judging-hall',
  'tiltfive/tilt-five-3d-terrain',
];

const byId = new Map((generated as Omit<MediaItem, 'caption'>[]).map((m) => [m.id, m]));
const fallbackCaption = (id: string) => id.split('/').pop()!.replace(/-/g, ' ');

export function media(id: string): MediaItem | undefined {
  const m = byId.get(id);
  return m && { ...m, caption: captions[id] ?? fallbackCaption(id) };
}
export const pick = (ids: string[] = []) => ids.map(media).filter((m): m is MediaItem => !!m);
export const allMedia = (): MediaItem[] => [...byId.keys()].map((id) => media(id)!);
