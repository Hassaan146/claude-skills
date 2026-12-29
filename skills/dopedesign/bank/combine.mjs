#!/usr/bin/env node
// Design bank combiner for the dopedesign skill. No dependencies; Node 18+.
//
//   node bank/combine.mjs pick --genre saas [--wild] [--bordered] [--classy] [--apple] [--seed 7] [--count 3] [--root <project dir>]
//        --classy: the brand itself must read classy (luxury, heritage). Only then may entries marked
//        classy (general rule 0e) come up, and always at the lowest weight.
//        --apple: the brief asks for an Apple look. Only then may entries marked opt_in "apple"
//        (apple-style.md: object-to-interface, Apple greys) come up, and the floating pill nav loses its rare penalty.
//   node bank/combine.mjs check --genre saas --choices "frame = open · footer = index · voice = snap · hover = fill · headings = wipe"
//   node bank/combine.mjs record --site "Name" --genre saas --choices "..." [--signature drop-pour] [--verdict kept|rejected|built]
//   node bank/combine.mjs validate
//
// pick   proposes Choices lines (five core choices plus nav, palette and layout) that fit the genre, respect every pair and conflict in the bank,
//        and are as far as possible from what was built before (bank/history.jsonl plus any
//        DIRECTION.md with a Choices: line under --root, default the current folder).
// check  tests a Choices line you wrote by hand against the same rules.
// record appends a finished build to bank/history.jsonl so the next pick moves away from it.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BANK = path.dirname(fileURLToPath(import.meta.url));
const SKILL = path.dirname(BANK);
const CORE = ['frame', 'footer', 'voice', 'hover', 'heading'];
// Site slots: one each per site, written on the Choices line after the five core choices, and never the same
// as the previous site (built or rejected). They don't count toward the "at most 2 of 5" overlap.
const SITE = ['nav', 'palette', 'layout'];
const LINE_KEYS = { frame: 'frame', footer: 'footer', voice: 'voice', hover: 'hover', headings: 'heading', heading: 'heading', nav: 'nav', palette: 'palette', layout: 'layout' };
const CONF = { high: 1.2, medium: 1, low: 0.8, provisional: 0.6 };
const STATUSES = ['active', 'candidate', 'banned', 'retired'];

// ---------- load ----------

function loadBank() {
  const slots = JSON.parse(fs.readFileSync(path.join(BANK, 'slots.json'), 'utf8'));
  const bySlot = {};
  const byId = new Map();
  for (const f of fs.readdirSync(path.join(BANK, 'entries')).filter((f) => f.endsWith('.json'))) {
    const j = JSON.parse(fs.readFileSync(path.join(BANK, 'entries', f), 'utf8'));
    bySlot[j.slot] = j.entries;
    for (const e of j.entries) {
      e.slot = j.slot;
      e.short = e.id.slice(j.slot.length + 1);
      byId.set(e.id, e);
    }
  }
  return { slots, bySlot, byId };
}

function genres() {
  return fs.readdirSync(path.join(SKILL, 'references', 'genres')).map((f) => f.replace(/\.md$/, ''));
}

export function parseChoices(line) {
  const out = {};
  const body = line.replace(/^.*?Choices:\s*/i, '');
  for (const part of body.split(/·|\|/)) {
    const m = part.match(/^\s*([a-z]+)\s*=\s*([a-z0-9-]+)/i);
    if (m && LINE_KEYS[m[1].toLowerCase()]) out[LINE_KEYS[m[1].toLowerCase()]] = m[2].toLowerCase();
  }
  return out;
}

function findDirections(root, depth = 4, found = []) {
  if (depth < 0) return found;
  let items = [];
  try { items = fs.readdirSync(root, { withFileTypes: true }); } catch { return found; }
  for (const it of items) {
    if (it.name === 'node_modules' || it.name.startsWith('.') || it.name === 'dist') continue;
    const p = path.join(root, it.name);
    if (it.isDirectory()) findDirections(p, depth - 1, found);
    else if (it.name === 'DIRECTION.md') found.push(p);
  }
  return found;
}

function loadHistory(root) {
  const file = path.join(BANK, 'history.jsonl');
  const rows = fs.existsSync(file)
    ? fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l))
    : [];
  const known = new Set(rows.map((r) => r.source && r.source.split(' ')[0]));
  for (const p of findDirections(path.resolve(root))) {
    const rel = path.relative(path.resolve(root), p).split(path.sep).join('/');
    if ([...known].some((k) => k && (rel.endsWith(k) || k.endsWith(rel)))) continue;
    const line = fs.readFileSync(p, 'utf8').split('\n').find((l) => /^\s*(\*\*)?Choices:?(\*\*)?/i.test(l) && l.includes('='));
    if (!line) continue;
    const choices = parseChoices(line);
    if (Object.keys(choices).length < 3) continue;
    rows.push({ site: path.basename(path.dirname(p)), date: fs.statSync(p).mtime.toISOString().slice(0, 10), source: rel, choices });
  }
  rows.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  return rows;
}

// ---------- rules shared by pick and check ----------

function related(e, key) { return (e[key] || []).map((x) => (typeof x === 'string' ? x : x.id)); }

function comboProblems(ids, byId) {
  const set = new Set(ids);
  const problems = [];
  for (const id of ids) {
    const e = byId.get(id);
    if (!e) { problems.push(`${id} is not in the bank`); continue; }
    if (e.status === 'banned') problems.push(`${id} is banned`);
    for (const c of e.conflicts || []) if (set.has(c.id)) problems.push(`${id} conflicts with ${c.id}: ${c.why}`);
    if (e.requires_any && !e.requires_any.some((r) => set.has(r))) problems.push(`${id} needs one of ${e.requires_any.join(', ')}`);
  }
  return problems;
}

function overlap(a, b) { return CORE.filter((s) => a[s] && a[s] === b[s]).length; }

// the site-slot value of the previous site (any verdict) and of the last built one: both are off limits
function lastSiteValues(slot, history) {
  const built = history.filter((h) => h.verdict !== 'rejected');
  const rows = [history[history.length - 1], built[built.length - 1]].filter(Boolean);
  return rows.map((h) => ({ site: h.site, value: siteValue(h, slot) })).filter((x) => x.value);
}
function siteValue(h, slot) { return (h.choices && h.choices[slot]) || h[slot]; }

function historyProblems(choices, history) {
  const problems = [];
  const built = history.filter((h) => h.verdict !== 'rejected');
  const last = built[built.length - 1];
  if (last) {
    if (choices.footer === last.choices.footer) problems.push(`footer ${choices.footer} repeats the last site (${last.site})`);
    if (choices.voice === last.choices.voice) problems.push(`voice ${choices.voice} repeats the last site (${last.site})`);
  }
  for (const slot of SITE) {
    if (!choices[slot]) continue;
    for (const l of lastSiteValues(slot, history)) {
      if (l.value === choices[slot]) { problems.push(`${slot} ${choices[slot]} repeats the previous site (${l.site})`); break; }
    }
  }
  for (const h of history) {
    const same = overlap(choices, h.choices);
    if (same > 2) problems.push(`shares ${same} of 5 with ${h.site}${h.verdict === 'rejected' ? ' (rejected)' : ''}; at most 2 allowed`);
  }
  return problems;
}

// ---------- pick ----------

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function entryWeight(e, genre, opts) {
  if (e.status !== 'active') return 0;
  if ((e.avoid || []).includes(genre)) return 0;
  if (e.opt_in && !opts[e.opt_in]) return 0; // e.g. apple-style.md entries: only when the brief asks for that look
  if (e.loud && (opts.calm || []).includes(genre) && !opts.wild) return 0; // calm genres get professional motion
  const rare = e.rare && !(opts.apple && (e.fits || []).includes(genre)) ? 0.2 : 1; // the floating pill: never by default
  const fits = (e.fits || []).includes(genre);
  const appleLook = opts.apple && (e.opt_in === 'apple' || (e.tags || []).includes('apple'));
  if (e.bordered && !fits && !opts.bordered) return 0;
  if (e.bordered && !opts.bordered && !appleLook) return 0.25 * (CONF[e.confidence] || 1); // allowed, but rare: needs a reason
  if (e.classy && !opts.classy) return 0; // rule 0e: classy routes only for brands that must read classy
  if (e.classy) return 0.15 * (CONF[e.confidence] || 1); // and last even then
  const fitW = fits ? (opts.wild ? 1.6 : 3) : opts.wild ? 1 : 0.35;
  const apple = appleLook ? 40 : 1; // the brief asked for the Apple look: its entries come first
  return fitW * (CONF[e.confidence] || 1) * rare * apple;
}

function usagePenalty(slot, value, history) {
  // recent builds weigh more: the last five builds, newest first, 1.0 .. 0.2
  const recent = history.filter((h) => h.verdict !== 'rejected').slice(-5).reverse();
  return recent.reduce((p, h, i) => p + (h.choices[slot] === value ? 1 - i * 0.2 : 0), 0);
}

function pick(bank, genre, history, opts) {
  const pools = CORE.map((slot) =>
    bank.bySlot[slot].map((e) => ({ e, w: entryWeight(e, genre, opts) })).filter((x) => x.w > 0),
  );
  const combos = [];
  const walk = (i, chosen) => {
    if (i === CORE.length) {
      const ids = chosen.map((x) => x.e.id);
      if (comboProblems(ids, bank.byId).length) return;
      const borrowed = chosen.filter((x) => !(x.e.fits || []).includes(genre)).length;
      if (borrowed > (opts.wild ? 3 : 1)) return; // borrow at most one slot from outside the genre (three with --wild)
      const choices = Object.fromEntries(chosen.map((x) => [x.e.slot, x.e.short]));
      if (historyProblems(choices, history).length) return;
      let score = chosen.reduce((s, x) => s + Math.log(x.w), 0);
      for (const x of chosen) score -= 0.6 * usagePenalty(x.e.slot, x.e.short, history);
      const set = new Set(ids);
      for (const x of chosen) for (const p of related(x.e, 'pairs')) if (set.has(p)) score += 0.4;
      const minDist = history.length ? Math.min(...history.map((h) => 5 - overlap(choices, h.choices))) : 5;
      score += 0.3 * minDist;
      combos.push({ choices, ids, score });
      return;
    }
    for (const x of pools[i]) walk(i + 1, [...chosen, x]);
  };
  walk(0, []);
  if (!combos.length) return [];
  // sample, weighted by exp(score), so each run gives a different good answer
  const r = rng(opts.seed);
  const out = [];
  let pool = combos.slice();
  while (out.length < opts.count && pool.length) {
    const max = Math.max(...pool.map((c) => c.score));
    const ws = pool.map((c) => Math.exp((c.score - max) * 1.5));
    let t = r() * ws.reduce((a, b) => a + b, 0);
    let k = 0;
    while (t > ws[k]) { t -= ws[k]; k++; }
    const c = pool[k];
    out.push(c);
    pool = pool.filter((p) => overlap(p.choices, c.choices) <= 2); // alternatives really differ
  }
  const usedSite = Object.fromEntries(SITE.map((s) => [s, new Set()]));
  return out.map((c) => {
    const site = pickSite(bank, genre, history, c.ids, r, opts, usedSite);
    const choices = { ...c.choices };
    const ids = [...c.ids];
    for (const [slot, e] of Object.entries(site)) { choices[slot] = e.short; ids.push(e.id); usedSite[slot].add(e.short); }
    return { ...c, choices, ids, extras: suggest(bank, genre, history, ids, r, opts) };
  });
}

// One nav, one palette and one layout per site. Never the previous site's; recent use and a repeated
// palette tone (light / dark / colour) push an entry down; the alternatives in one run differ from each other.
function pickSite(bank, genre, history, takenIds, r, opts, usedSite) {
  const res = {};
  const taken = [...takenIds];
  const recent = history.slice(-5).reverse();
  const toneOf = (h) => bank.byId.get(`palette.${siteValue(h, 'palette')}`)?.tone;
  const lastTones = history.slice(-2).map(toneOf);
  for (const slot of SITE) {
    const list = bank.bySlot[slot] || [];
    if (list.filter((e) => e.status === 'active').length < 2) continue;
    const banned = new Set(lastSiteValues(slot, history).map((l) => l.value));
    let pool = list
      .map((e) => {
        let w = entryWeight(e, genre, opts);
        if (banned.has(e.short)) return { e, w: 0 };
        recent.forEach((h, i) => { if (siteValue(h, slot) === e.short) w *= 0.3 + i * 0.15; });
        if (slot === 'palette' && lastTones.length === 2 && lastTones[0] && lastTones[0] === lastTones[1] && e.tone === lastTones[0]) w *= 0.15;
        if (related(e, 'pairs').some((p) => taken.includes(p))) w *= 1.8;
        for (const t of taken) if (related(bank.byId.get(t) || {}, 'pairs').includes(e.id)) w *= 1.8;
        return { e, w };
      })
      .filter((x) => x.w > 0 && !comboProblems([...taken, x.e.id], bank.byId).length);
    // outside --wild, only the genre's own fits; a genre with none yet leaves the slot to the genre file
    if (!opts.wild) pool = pool.filter((x) => (x.e.fits || []).includes(genre));
    const fresh = pool.filter((x) => !usedSite[slot].has(x.e.short));
    if (fresh.length) pool = fresh;
    // the brief asked for a look (--apple): its own entries win outright
    const asked = pool.filter((x) => x.e.opt_in && opts[x.e.opt_in]);
    if (asked.length) pool = asked;
    if (!pool.length) continue;
    let t = r() * pool.reduce((a, x) => a + x.w, 0);
    let k = 0;
    while (t > pool[k].w && k < pool.length - 1) { t -= pool[k].w; k++; }
    res[slot] = pool[k].e;
    taken.push(pool[k].e.id);
  }
  return res;
}

function suggest(bank, genre, history, chosenIds, r, opts) {
  const res = {};
  const recentSig = new Set(history.slice(-3).map((h) => h.signature).filter(Boolean));
  const want = { ...bank.slots.suggest.slots };
  for (const slot of Object.keys(bank.slots.open.slots)) {
    if (SITE.includes(slot)) continue;
    if ((bank.bySlot[slot] || []).filter((e) => e.status === 'active').length >= 2) want[slot] = 1;
  }
  const taken = [...chosenIds];
  for (const [slot, n] of Object.entries(want)) {
    const pool = (bank.bySlot[slot] || [])
      .map((e) => {
        let w = entryWeight(e, genre, opts);
        if (slot === 'signature' && recentSig.has(e.short)) w *= 0.15;
        if (related(e, 'pairs').some((p) => taken.includes(p))) w *= 1.8;
        return { e, w };
      })
      .filter((x) => x.w > 0);
    // outside --wild, suggestions come from the genre's own fits when any exist
    const fitting = pool.filter((x) => (x.e.fits || []).includes(genre));
    if (!opts.wild && fitting.length) pool.splice(0, pool.length, ...fitting);
    res[slot] = [];
    for (let i = 0; i < n; i++) {
      const ok = pool.filter((x) => !res[slot].includes(x.e) && !comboProblems([...taken, x.e.id], bank.byId).length);
      if (!ok.length) break;
      let t = r() * ok.reduce((a, x) => a + x.w, 0);
      let k = 0;
      while (t > ok[k].w) { t -= ok[k].w; k++; }
      res[slot].push(ok[k].e);
      taken.push(ok[k].e.id);
    }
  }
  return res;
}

function choicesLine(c) {
  const site = SITE.filter((s) => c[s]).map((s) => ` · ${s} = ${c[s]}`).join('');
  return `Choices: frame = ${c.frame} · footer = ${c.footer} · voice = ${c.voice} · hover = ${c.hover} · headings = ${c.heading}${site}`;
}

// ---------- validate ----------

function validate(bank) {
  const errors = [];
  const warns = [];
  const g = new Set(genres());
  const ids = new Set();
  for (const [slot, list] of Object.entries(bank.bySlot)) {
    for (const e of list) {
      if (ids.has(e.id)) errors.push(`duplicate id ${e.id}`);
      ids.add(e.id);
      if (!e.id.startsWith(slot + '.')) errors.push(`${e.id} must start with "${slot}."`);
      for (const k of ['name', 'summary', 'confidence', 'status']) if (e[k] == null) errors.push(`${e.id} has no ${k}`);
      if (!STATUSES.includes(e.status)) errors.push(`${e.id} status ${e.status} not in ${STATUSES.join('/')}`);
      if (!CONF[e.confidence] && e.status !== 'banned') errors.push(`${e.id} confidence ${e.confidence} not in ${Object.keys(CONF).join('/')}`);
      for (const x of [...(e.fits || []), ...(e.avoid || [])]) if (!g.has(x)) errors.push(`${e.id} names unknown genre ${x}`);
      if (e.status === 'active' && slot !== 'banned' && !(e.fits || []).length) warns.push(`${e.id} fits no genre yet`);
      if (slot === 'palette') {
        if (!['light', 'dark', 'colour'].includes(e.tone)) errors.push(`${e.id} tone must be light, dark or colour`);
        for (const k of ['ground', 'ink', 'accent']) if (!/^#[0-9a-f]{6}$/i.test(e.tokens?.[k] || '')) errors.push(`${e.id} tokens.${k} must be a #rrggbb colour`);
      }
    }
  }
  for (const e of bank.byId.values()) {
    for (const r of [...related(e, 'conflicts'), ...related(e, 'pairs'), ...(e.requires_any || [])]) {
      if (!bank.byId.has(r)) errors.push(`${e.id} points to unknown ${r}`);
    }
  }
  // genre files' Choices lines must only name ids that exist, and fits must agree with them
  for (const genre of g) {
    const txt = fs.readFileSync(path.join(SKILL, 'references', 'genres', genre + '.md'), 'utf8');
    const line = txt.split('\n').find((l) => l.startsWith('**Choices**'));
    if (!line) { warns.push(`genres/${genre}.md has no Choices line`); continue; }
    for (const part of line.split('):')[1].split('·')) {
      const words = part.trim().replace(/\.$/, '').split(/\s+/);
      const slot = LINE_KEYS[words[0]];
      for (const v of words.slice(1).join(' ').split(',').map((s) => s.trim().split(' ')[0]).filter(Boolean)) {
        const e = bank.byId.get(`${slot}.${v}`);
        if (!e) errors.push(`genres/${genre}.md suggests ${slot}.${v}, which is not in the bank`);
        else if (!(e.fits || []).includes(genre)) warns.push(`${e.id} is on ${genre}'s Choices line but its fits leave ${genre} out`);
      }
    }
  }
  for (const s of CORE) if ((bank.bySlot[s] || []).filter((e) => e.status === 'active').length < 3) errors.push(`core slot ${s} needs 3+ active entries`);
  for (const s of SITE) if ((bank.bySlot[s] || []).filter((e) => e.status === 'active' && !e.opt_in && !e.rare).length < 4) errors.push(`site slot ${s} needs 4+ everyday entries (not rare, not opt-in) so it can vary`);
  // calm genres must keep 4+ voices after loud ones are removed, or variety collapses
  for (const g2 of bank.slots.calm_genres?.list || []) {
    const n = bank.bySlot.voice.filter((e) => e.status === 'active' && !e.loud && (e.fits || []).includes(g2)).length;
    if (n < 4) errors.push(`calm genre ${g2} has only ${n} non-loud voices on its shortlist; needs 4+`);
  }
  return { errors, warns, count: ids.size };
}

// ---------- cli ----------

function args(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const k = a.slice(2);
      const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
      o[k] = v;
    } else o._.push(a);
  }
  return o;
}

function main() {
  const a = args(process.argv.slice(2));
  const cmd = a._[0] || 'pick';
  const bank = loadBank();
  const root = a.root || process.cwd();

  if (cmd === 'validate') {
    const { errors, warns, count } = validate(bank);
    warns.forEach((w) => console.log('warn  ' + w));
    errors.forEach((e) => console.log('ERROR ' + e));
    console.log(`${count} entries, ${errors.length} errors, ${warns.length} warnings`);
    process.exit(errors.length ? 1 : 0);
  }

  const genre = a.genre;
  if ((cmd === 'pick' || cmd === 'record') && (!genre || !genres().includes(genre))) {
    console.error(`--genre must be one of: ${genres().join(', ')}`);
    process.exit(2);
  }
  const history = loadHistory(root);

  if (cmd === 'pick') {
    const opts = { wild: !!a.wild, bordered: !!a.bordered, classy: !!a.classy, apple: !!a.apple, calm: bank.slots.calm_genres?.list || [], count: Number(a.count || 3), seed: Number(a.seed || Date.now() % 1e9) };
    const res = pick(bank, genre, history, opts);
    if (a.json) { console.log(JSON.stringify(res.map((c) => ({ choices: c.choices, extras: Object.fromEntries(Object.entries(c.extras).map(([k, v]) => [k, v.map((e) => e.id)])) })), null, 2)); return; }
    if (!res.length) { console.log('No combination passes every rule. Try --wild, or check the history for a repeated footer or voice.'); process.exit(1); }
    console.log(`# ${res.length} combination${res.length > 1 ? 's' : ''} for ${genre}${opts.wild ? ' (wild: outside the genre shortlist allowed)' : ''}, seed ${opts.seed}`);
    console.log(`History read: ${history.length} builds, last = ${history.filter((h) => h.verdict !== 'rejected').at(-1)?.site ?? 'none'}\n`);
    res.forEach((c, i) => {
      console.log(`## ${i + 1}. ${choicesLine(c.choices)}`);
      for (const id of c.ids) {
        const e = bank.byId.get(id);
        const fit = (e.fits || []).includes(genre) ? 'on the genre shortlist' : 'borrowed from outside the genre';
        const tok = e.tokens ? ' ' + Object.entries(e.tokens).map(([k, v]) => `${k} ${Array.isArray(v) ? v.join('/') : v}`).join(', ') + '.' : '';
        console.log(`- ${id}: ${e.summary}${tok} (${fit}; ${e.confidence})${e.bordered ? ' BORDERED: write the reason from this brand, or re-pick.' : ''}${e.rare ? ' RARE: say why this brand wants it.' : ''}`);
      }
      for (const [slot, list] of Object.entries(c.extras)) {
        for (const e of list) console.log(`- try ${e.id}: ${e.summary}${(e.fits || []).includes(genre) ? '' : ' (nothing on the genre shortlist yet; borrowed)'}${e.classy ? ' CLASSY: last resort, name why a classy sans failed (rule 0e).' : ''}`);
      }
      console.log('');
    });
    console.log('Never: ' + bank.bySlot.banned.map((e) => e.name.toLowerCase()).join('; ') + '.');
    return;
  }

  if (cmd === 'check' || cmd === 'record') {
    if (!a.choices) { console.error('--choices "frame = … · footer = … · voice = … · hover = … · headings = …" is required'); process.exit(2); }
    const choices = parseChoices(String(a.choices));
    const missing = CORE.filter((s) => !choices[s]);
    const missingSite = SITE.filter((s) => !choices[s] && (bank.bySlot[s] || []).length >= 2);
    const ids = [...CORE, ...SITE].filter((s) => choices[s]).map((s) => `${s}.${choices[s]}`);
    const problems = [
      ...missing.map((s) => `no ${s} in the line`),
      ...missingSite.map((s) => `no ${s} in the line (add "${s} = …" so the next site can move away from it)`),
      ...comboProblems(ids, bank.byId),
      ...historyProblems(choices, history.filter((h) => h.site !== a.site)),
    ];
    for (const id of ids) {
      const e = bank.byId.get(id);
      if (e?.bordered) problems.push(`${id} is bordered: the direction must give a reason from this brand`);
      if (e?.opt_in && !a[e.opt_in]) problems.push(`${id} is only for briefs that ask for it (--${e.opt_in})`);
      if (e?.rare && !a.apple) problems.push(`${id} is rare: the direction must give a reason from this brand`);
      if (e?.loud && (bank.slots.calm_genres?.list || []).includes(genre) && !a.wild) problems.push(`${id} is loud motion; ${genre} uses calm, professional motion (pass --wild only if the brief asks for loud)`);
    }
    if (cmd === 'check') {
      problems.forEach((p) => console.log('- ' + p));
      console.log(problems.length ? `${problems.length} problem(s)` : 'ok: passes the bank rules and differs from history');
      process.exit(problems.some((p) => !p.includes('bordered') && !p.includes('is rare') && !p.includes('so the next site')) ? 1 : 0);
    }
    if (!a.site) { console.error('--site is required'); process.exit(2); }
    const row = { site: a.site, date: new Date().toISOString().slice(0, 10), genre, source: a.source || 'recorded', choices };
    if (a.signature) row.signature = String(a.signature);
    if (a.verdict) row.verdict = String(a.verdict);
    fs.appendFileSync(path.join(BANK, 'history.jsonl'), JSON.stringify(row) + '\n');
    if (problems.length) console.log('recorded, with warnings:\n' + problems.map((p) => '- ' + p).join('\n'));
    else console.log('recorded');
    return;
  }

  console.error(`unknown command ${cmd}`);
  process.exit(2);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
