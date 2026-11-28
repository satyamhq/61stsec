// ============================================================
// 61st Sec — Timewaster Video Library Data
// 6 entries, links are '#' until owner supplies real videos.
// ============================================================

export interface VideoEntry {
  id: string;
  title: string;
  duration: string;
  thumbnail: string;
  alt: string;
  href: string;
}

export const VIDEOS: VideoEntry[] = [
  {
    id: 'vid-1',
    title: 'THE EXTRA SECOND NOBODY ASKED FOR',
    duration: '01:01',
    thumbnail: '/images/img-39-video-thumb-1.webp',
    alt: '61st Original matte black tallboy can lit against dark smoke for film reel 01',
    href: '#',
  },
  {
    id: 'vid-2',
    title: 'THE 61ST SECOND SPRINT',
    duration: '00:61',
    thumbnail: '/images/img-40-video-thumb-2.webp',
    alt: '61st Sec Red, Original, and Frost tallboy cans tilted in high-speed motion blur lighting',
    href: '#',
  },
  {
    id: 'vid-3',
    title: 'LAST CALL NEVER STOPPED ZERO',
    duration: '02:01',
    thumbnail: '/images/img-41-video-thumb-3.webp',
    alt: 'Chilled 61st Red tallboy can in deep crimson late-night bar spotlight',
    href: '#',
  },
  {
    id: 'vid-4',
    title: 'ONE CAN IN A FRIDGE OF WATER',
    duration: '01:15',
    thumbnail: '/images/img-42-video-thumb-4.webp',
    alt: '61st Frost ice-teal tallboy can surrounded by frost shards and condensation',
    href: '#',
  },
  {
    id: 'vid-5',
    title: 'ZERO PERCENT. MAX REPS.',
    duration: '00:45',
    thumbnail: '/images/img-43-video-thumb-5.webp',
    alt: 'Angled 61st Original tallboy can crashing through gold light spray for film reel 05',
    href: '#',
  },
  {
    id: 'vid-6',
    title: 'CAMPFIRE AT 00:61 AM',
    duration: '01:30',
    thumbnail: '/images/img-44-video-thumb-6.webp',
    alt: 'Three 61st Sec tallboy cans lit by warm amber campfire glow',
    href: '#',
  },
];
