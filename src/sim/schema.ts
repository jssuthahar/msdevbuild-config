/**
 * "Simulate on Azure": one lesson's simulation, driven by a JSON file (EDUCATION ONLY, nothing
 * is deployed). A learner without an Azure subscription reads the requirement, sees the
 * architecture, "builds" it in a mock portal, runs a request through it and breaks it.
 *
 * Build choices matter: a toggle effect can be `guarded` by a build field, so a learner who
 * configured the fix (e.g. Redis TTL 30 s) sees the fixed outcome, and one who did not sees it break.
 * validateSim() runs at build time and throws on any broken reference.
 */

export type Sound = 'click' | 'progress' | 'success' | 'error' | 'whoosh' | 'coin';
export type Tone = 'red' | 'amber' | 'green';

export interface SimService {
  id: string;
  name: string;
  /** Emoji or short glyph shown in the box. */
  icon: string;
  /** Azure service name (e.g. "Azure Front Door"). */
  service: string;
  role: string;
  why: string;
  /** Box centre on a 1000 × 600 canvas. */
  x: number;
  y: number;
  kind?: 'user' | 'azure' | 'external';
}

export interface SimField {
  key: string;
  label: string;
  type: 'text' | 'select' | 'toggle' | 'number';
  default: string | number | boolean;
  options?: string[];
  /** Why this setting matters, shown next to the field. */
  why: string;
  unit?: string;
}

export interface SimBuildStep {
  /** The box this step creates. */
  service: string;
  /** Portal blade title, e.g. "Create API Management service". */
  blade: string;
  fields: SimField[];
  /** Length of the fake deployment, seconds. */
  deploySecs: number;
}

export interface SimHop {
  from: string;
  to: string;
  label: string;
  ms: number;
  /** Illustrative cost in the lesson currency, per 1,000 requests. */
  cost?: number;
  /** Extra meter values for this hop, keyed by meter id (e.g. tokens, events). */
  values?: Record<string, number>;
  note: string;
}

export interface SimEffect {
  type: 'block' | 'reroute' | 'slow' | 'skip' | 'duplicate';
  /** Hop index (0-based) where the effect happens. */
  at: number;
  status?: number;
  /** reroute: the service that takes over at `at`. */
  rerouteTo?: string;
  addMs?: number;
  /** skip: hops after `at` that are skipped (e.g. a cache hit). */
  skip?: number[];
  tone: Tone;
  sound: Sound;
  /** What the learner sees, in one or two sentences. */
  message: string;
}

export interface SimToggle {
  id: string;
  label: string;
  icon: string;
  kind: 'failure' | 'feature';
  effect: SimEffect;
  /** If the learner's build has `field` = `equals`, this effect applies instead (the design fix). */
  guard?: { field: string; equals: string | number | boolean; effect: SimEffect };
}

export interface SimLesson {
  id: string;
  title: string;
  currency: string;
  pricesNote: string;
  requirement: { story: string; functional: string[]; nonFunctional: { label: string; target: string }[] };
  services: SimService[];
  links: { from: string; to: string; label?: string }[];
  build: SimBuildStep[];
  meters: { id: string; label: string; unit: string }[];
  run: { request: string; hops: SimHop[] };
  toggles: SimToggle[];
  breaks: { toggle: string; userSees: string; why: string; fix: string }[];
  deploy?: { steps: string[]; costWarning: string; links: { label: string; href: string }[] };
}

/** Build-time check: every id points somewhere real. Throws with a list of problems. */
export function validateSim(s: SimLesson): SimLesson {
  const errs: string[] = [];
  const svc = new Set(s.services.map((x) => x.id));
  const fields = new Set(s.build.flatMap((b) => b.fields.map((f) => `${b.service}.${f.key}`)));
  const meters = new Set(s.meters.map((m) => m.id));
  const need = (ok: boolean, msg: string) => { if (!ok) errs.push(msg); };
  if (svc.size !== s.services.length) errs.push('duplicate service id');
  s.links.forEach((l, i) => { need(svc.has(l.from), `links[${i}].from "${l.from}"`); need(svc.has(l.to), `links[${i}].to "${l.to}"`); });
  s.build.forEach((b, i) => {
    need(svc.has(b.service), `build[${i}].service "${b.service}"`);
    b.fields.forEach((f) => need(f.type !== 'select' || !!f.options?.includes(String(f.default)), `${b.service}.${f.key} default not in options`));
  });
  s.run.hops.forEach((h, i) => {
    need(svc.has(h.from), `hops[${i}].from "${h.from}"`); need(svc.has(h.to), `hops[${i}].to "${h.to}"`);
    Object.keys(h.values ?? {}).forEach((k) => need(meters.has(k), `hops[${i}] meter "${k}"`));
  });
  const n = s.run.hops.length;
  const effect = (e: SimEffect, where: string) => {
    need(e.at >= 0 && e.at < n, `${where}.at ${e.at} out of range`);
    if (e.rerouteTo) need(svc.has(e.rerouteTo), `${where}.rerouteTo "${e.rerouteTo}"`);
    (e.skip ?? []).forEach((k) => need(k >= 0 && k < n, `${where}.skip ${k}`));
  };
  s.toggles.forEach((t) => {
    effect(t.effect, `toggle ${t.id}`);
    if (t.guard) { need(fields.has(t.guard.field), `toggle ${t.id} guard field "${t.guard.field}"`); effect(t.guard.effect, `toggle ${t.id}.guard`); }
  });
  s.breaks.forEach((b) => need(s.toggles.some((t) => t.id === b.toggle), `breaks toggle "${b.toggle}"`));
  if (errs.length) throw new Error(`Simulation "${s.id}" is invalid:\n- ${errs.join('\n- ')}`);
  return s;
}
