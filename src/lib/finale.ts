export const FINALE_FRAME_COUNT = 214;

export const finaleFramePath = (n: number) =>
  `/frames3/frame_${String(n).padStart(4, "0")}.jpg`;

export type FinaleBeat = {
  id: string;
  show: number;
  hide: number;
  label: string;
  quote: string;
  speaker: string;
};

export const FINALE_BEATS: FinaleBeat[] = [
  {
    id: "f1",
    show: 0.1,
    hide: 0.3,
    label: "01 — Legacy",
    quote: "A hero isn't measured by the size of his strength, but by the strength of his heart.",
    speaker: "On what makes a hero",
  },
  {
    id: "f2",
    show: 0.4,
    hide: 0.6,
    label: "02 — Farewell",
    quote: "Heroes aren't born. They're built, one choice at a time, in the moments no one else is watching.",
    speaker: "On what makes a hero",
  },
];

export const FINALE_INTRO_FADE_END = 0.08;
