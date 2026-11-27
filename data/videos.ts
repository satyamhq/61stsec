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
    title: 'THE STOPWATCH THAT REFUSED 60',
    duration: '01:01',
    thumbnail: '/images/img-39-video-thumb-1.webp',
    alt: '61st Sec non-alcoholic beer video thumbnail showing a stopwatch bent past 60 at 61',
    href: '#',
  },
  {
    id: 'vid-2',
    title: 'THE 61ST SECOND SPRINT',
    duration: '00:61',
    thumbnail: '/images/img-40-video-thumb-2.webp',
    alt: '61st Sec non-alcoholic beer cans racing on a running track',
    href: '#',
  },
  {
    id: 'vid-3',
    title: 'EVERY CLOCK IN THE BAR IS WRONG',
    duration: '02:01',
    thumbnail: '/images/img-41-video-thumb-3.webp',
    alt: 'Bar counter with wall clocks including one showing the 61st second for 61st Sec non-alcoholic beer',
    href: '#',
  },
  {
    id: 'vid-4',
    title: 'ONE CAN IN A FRIDGE OF WATER',
    duration: '01:15',
    thumbnail: '/images/img-42-video-thumb-4.webp',
    alt: 'Single 61st Sec non-alcoholic beer can chilling in a fridge full of clear bottles',
    href: '#',
  },
  {
    id: 'vid-5',
    title: 'ZERO PERCENT. MAX REPS.',
    duration: '00:45',
    thumbnail: '/images/img-43-video-thumb-5.webp',
    alt: 'Gym stopwatch and giant 61st Sec non-alcoholic beer can being bench-pressed',
    href: '#',
  },
  {
    id: 'vid-6',
    title: 'CAMPFIRE UNDER THE 61ST MOON',
    duration: '01:30',
    thumbnail: '/images/img-44-video-thumb-6.webp',
    alt: 'Three 61st Sec non-alcoholic beer cans around a campfire under a watch-face moon',
    href: '#',
  },
];
