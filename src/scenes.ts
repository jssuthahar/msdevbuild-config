/**
 * Lesson scenes (components/StickScene.astro): a hand-made scene file, or one
 * of the templates in scenes/templates.js filled with the lesson's own words.
 * Keep labels short: the drawing fits them (it shrinks text to 7 px, then
 * truncates), but 1–4 words per label reads best.
 */
export interface Side { title: string; note: string }

export type TemplateData = {
  /** Tick off 2–4 key points on a board. */
  checklist: { title: string; items: string[] };
  /** Two options side by side; the presenter weighs each and picks one (or both / none). verdict: ≤ 30 chars. */
  compare: { a: Side; b: Side; pick?: 'a' | 'b' | 'both' | 'none'; verdict?: string };
  /** A parcel (item) goes through 2–5 steps in order. */
  flow: { steps: string[]; item: string };
  /** A check refuses `bad` and lets `good` through to `target`. */
  gate: { gate: string; good: string; bad: string; target: string };
  /** A hub sends requests to 2–4 targets; tags = what each request is. */
  router: { hub: string; targets: string[]; tags?: string[] };
  /** 2–5 layers, top first, built from the bottom up. */
  stack: { title: string; layers: string[] };
  /** Put an item in a container (op 'both' = and get it back). */
  store: { box: string; item: string; op?: 'put' | 'both' };
  /** One pull changes a setting from → to. */
  lever: { machine: string; from: string; to: string };
  /** A loop over 2–4 items; out may use {x}. */
  belt: { items: string[]; code: string; var: string; out?: string };
};
export type TemplateName = keyof TemplateData;

export type SceneSpec =
  | { scene: string; caption: string }
  | { [K in TemplateName]: { template: K; data: TemplateData[K]; caption: string } }[TemplateName];
