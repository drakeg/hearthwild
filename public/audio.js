// Wayhallow's sound (HW-148): music, ambience and effects, all synthesized in the browser with the
// Web Audio API. Nothing here is a recording or a licensed asset.
//
// Music is generative: each zone has a mood (key, mode, tempo, timbre, ambience). A slow pad plays
// its chords and a soft pluck wanders over them; in combat a drum layer fades in. Dungeons and raids
// have darker moods. Moving between zones crossfades the music.
//
// The composing functions are pure (they return notes, not sounds) so they can be tested in Node.

// ---------- Moods ----------
const MODES = {
  major: [0, 2, 4, 5, 7, 9, 11],
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  minor: [0, 2, 3, 5, 7, 8, 10],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
};
// Chord progressions as scale degrees (0 = the key's first note), one chord per two bars.
const PROGRESSIONS = {
  bright: [0, 4, 5, 3],
  warm: [0, 3, 4, 0],
  open: [0, 6, 3, 4],
  dark: [0, 5, 3, 4],
  still: [0, 5, 0, 3],
};
export const MOODS = {
  stillwood: { root: 62, mode: "major", bpm: 66, progression: "warm", pad: "triangle", lead: "sine", leadChance: 0.42, brightness: 1700, ambience: { wind: 0.25, birds: 1 } },
  downs: { root: 67, mode: "mixolydian", bpm: 72, progression: "bright", pad: "triangle", lead: "triangle", leadChance: 0.45, brightness: 2000, ambience: { wind: 0.4, birds: 0.8 } },
  marsh: { root: 64, mode: "dorian", bpm: 58, progression: "still", pad: "sawtooth", lead: "sine", leadChance: 0.3, brightness: 900, ambience: { wind: 0.15, crickets: 0.9, frogs: 0.7 } },
  frost: { root: 69, mode: "minor", bpm: 52, progression: "open", pad: "sine", lead: "bell", leadChance: 0.3, brightness: 2400, ambience: { wind: 0.85 } },
  crags: { root: 60, mode: "dorian", bpm: 60, progression: "dark", pad: "sawtooth", lead: "triangle", leadChance: 0.32, brightness: 1100, ambience: { wind: 0.7 } },
  ember: { root: 65, mode: "phrygian", bpm: 56, progression: "dark", pad: "sawtooth", lead: "triangle", leadChance: 0.28, brightness: 800, ambience: { wind: 0.2, rumble: 0.8 } },
  gloam: { root: 59, mode: "minor", bpm: 50, progression: "still", pad: "sawtooth", lead: "sine", leadChance: 0.26, brightness: 700, ambience: { crickets: 0.8, wind: 0.2 } },
  dunes: { root: 62, mode: "phrygian", bpm: 62, progression: "open", pad: "triangle", lead: "triangle", leadChance: 0.36, brightness: 1500, ambience: { wind: 0.6 } },
  reach: { root: 63, mode: "lydian", bpm: 54, progression: "open", pad: "sine", lead: "bell", leadChance: 0.38, brightness: 2600, ambience: { wind: 0.25, shimmer: 0.6 } },
  dungeon: { root: 57, mode: "minor", bpm: 48, progression: "dark", pad: "sawtooth", lead: "sine", leadChance: 0.2, brightness: 600, ambience: { drips: 0.8, rumble: 0.3 } },
  raid: { root: 61, mode: "phrygian", bpm: 50, progression: "dark", pad: "sawtooth", lead: "bell", leadChance: 0.24, brightness: 750, ambience: { drips: 0.5, rumble: 0.6 } },
};
// Which mood plays where: a dungeon or raid when inside one, otherwise the zone's own.
export function moodFor({ zone, instance, raid }) {
  if (instance) return raid ? "raid" : "dungeon";
  return MOODS[zone] ? zone : "stillwood";
}

// A small, seedable random number generator, so a test (or a recording) can be repeated.
export function rng(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
const degree = (mood, d, octave = 0) => {
  const steps = MODES[mood.mode],
    n = ((d % 7) + 7) % 7;
  return mood.root + steps[n] + 12 * (octave + Math.floor(d / 7));
};
// The chord (three MIDI notes, low) for a bar.
export function chordFor(mood, bar) {
  const prog = PROGRESSIONS[mood.progression],
    d = prog[Math.floor(bar / 2) % prog.length];
  return [degree(mood, d, -1), degree(mood, d + 2, -1), degree(mood, d + 4, -1)];
}
// Everything one bar plays, in beats from the bar's start: the pad chord, and sparse pluck notes
// drawn from the chord and the scale's gentlest steps (a pentatonic flavour).
export function composeBar(mood, bar, random) {
  const notes = [],
    chord = chordFor(mood, bar);
  if (bar % 2 === 0) for (const midi of chord) notes.push({ voice: "pad", beat: 0, beats: 8, midi });
  const safe = [0, 1, 2, 4, 5].map((d) => degree(mood, d, 1));
  for (let beat = 0; beat < 4; beat++) {
    if (random() > mood.leadChance) continue;
    const pool = random() < 0.5 ? chord.map((m) => m + 24) : safe,
      midi = pool[Math.floor(random() * pool.length)],
      at = beat + (random() < 0.3 ? 0.5 : 0);
    notes.push({ voice: "lead", beat: at, beats: 1.5, midi });
  }
  return notes;
}
// The combat drums for a bar: a deep hit on beats 1 and 3, lighter ones between.
export function drumBar(bar) {
  const hits = [
    { beat: 0, drum: "low" },
    { beat: 2, drum: "low" },
    { beat: 1.5, drum: "high" },
    { beat: 3.5, drum: "high" },
  ];
  if (bar % 4 === 3) hits.push({ beat: 3, drum: "low" }, { beat: 3.25, drum: "low" });
  return hits;
}
export const midiToHz = (m) => 440 * 2 ** ((m - 69) / 12);

// Which effects to play for what changed in the player's own state between two updates.
export function changes(before, now) {
  if (!before) return [];
  const out = [];
  if (now.level > before.level) out.push("level");
  else if (now.questsDone > before.questsDone) out.push("quest");
  if (now.coins > before.coins) out.push("coins");
  if (now.items > before.items) out.push("loot");
  if (now.dead && !before.dead) out.push("death");
  return out;
}
// Which effect, if any, a world event plays for this player. `struck` remembers creatures the
// player has hit, so their deaths sound like the player's own victory.
export function eventEffect(e, selfId, struck) {
  if (e.kind === "strike" && e.from === selfId) {
    struck.add(e.target);
    if (struck.size > 50) struck.delete(struck.values().next().value);
    return e.swing ? "swing" : "spell";
  }
  if (e.kind === "hit" && e.to === selfId) return "impact";
  if (e.kind === "death" && struck.has(e.target)) {
    struck.delete(e.target);
    return "defeat";
  }
  if (e.kind === "achievement" && e.to === selfId) return "achievement";
  if (e.kind === "telegraph") return "warning";
  return null;
}

// ---------- Settings ----------
export const DEFAULT_VOLUMES = { master: 0.8, music: 0.55, ambience: 0.6, effects: 0.8 };
const KEY = "wayhallow-audio";
export function loadVolumes(storage = globalThis.localStorage) {
  try {
    const v = JSON.parse(storage?.getItem(KEY) ?? "{}");
    const out = { ...DEFAULT_VOLUMES };
    for (const k of Object.keys(out)) if (Number.isFinite(v[k])) out[k] = Math.max(0, Math.min(1, v[k]));
    return out;
  } catch {
    return { ...DEFAULT_VOLUMES };
  }
}
function saveVolumes(v, storage = globalThis.localStorage) {
  try {
    storage?.setItem(KEY, JSON.stringify(v));
  } catch {}
}

// ---------- The engine (browser only) ----------
export function createAudio({ AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext, context, seed = Date.now() } = {}) {
  if (!AudioCtx && !context) return null;
  const ctx = context ?? new AudioCtx(),
    random = rng(seed),
    volumes = loadVolumes(),
    master = ctx.createGain(),
    musicBus = ctx.createGain(),
    ambienceBus = ctx.createGain(),
    effectsBus = ctx.createGain(),
    compressor = ctx.createDynamicsCompressor();
  compressor.threshold.value = -14;
  compressor.ratio.value = 4;
  for (const bus of [musicBus, ambienceBus, effectsBus]) bus.connect(master);
  master.connect(compressor).connect(ctx.destination);
  // A short, dark reverb shared by the music.
  const reverb = ctx.createConvolver(),
    wet = ctx.createGain();
  reverb.buffer = impulse(ctx, 3.2, 2.6);
  wet.gain.value = 0.32;
  reverb.connect(wet).connect(musicBus);
  const noise = noiseBuffer(ctx);
  function applyVolumes() {
    const t = ctx.currentTime;
    master.gain.setTargetAtTime(volumes.master, t, 0.05);
    musicBus.gain.setTargetAtTime(volumes.music * 1.1, t, 0.05);
    ambienceBus.gain.setTargetAtTime(volumes.ambience * 1.2, t, 0.05);
    effectsBus.gain.setTargetAtTime(volumes.effects * 0.7, t, 0.05);
  }
  applyVolumes();

  // ----- Music -----
  let track = null; // { mood, gain, drums, bar, nextBarAt }
  function startTrack(name) {
    const mood = MOODS[name],
      gain = ctx.createGain(),
      drums = ctx.createGain(),
      t = ctx.currentTime;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(1, t + 3);
    drums.gain.value = 0;
    gain.connect(musicBus);
    gain.connect(reverb);
    drums.connect(gain);
    if (track) {
      const old = track;
      old.gain.gain.cancelScheduledValues(t);
      old.gain.gain.setValueAtTime(old.gain.gain.value, t);
      old.gain.gain.linearRampToValueAtTime(0, t + 3);
      old.stopped = true;
      setTimeout(() => old.gain.disconnect(), 4000);
    }
    track = { name, mood, gain, drums, bar: 0, nextBarAt: t + 0.2 };
  }
  function tone(dest, { midi, at, dur, type, level, cutoff }) {
    const osc = ctx.createOscillator(),
      g = ctx.createGain(),
      f = ctx.createBiquadFilter();
    const bell = type === "bell";
    osc.type = bell ? "sine" : type;
    osc.frequency.value = midiToHz(midi);
    f.type = "lowpass";
    f.frequency.value = cutoff;
    const attack = dur > 4 ? 1.6 : 0.01,
      release = dur > 4 ? 2.2 : bell ? 1.6 : 0.9;
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(level, at + attack);
    if (dur > 4) g.gain.setValueAtTime(level, at + dur - release);
    g.gain.exponentialRampToValueAtTime(0.0001, at + (dur > 4 ? dur : attack + release));
    osc.connect(f).connect(g).connect(dest);
    osc.start(at);
    osc.stop(at + dur + release + 0.1);
    if (bell) {
      // A bell: add an inharmonic partial that fades faster.
      const o2 = ctx.createOscillator(),
        g2 = ctx.createGain();
      o2.frequency.value = midiToHz(midi) * 2.76;
      g2.gain.setValueAtTime(level * 0.35, at);
      g2.gain.exponentialRampToValueAtTime(0.0001, at + 0.8);
      o2.connect(g2).connect(dest);
      o2.start(at);
      o2.stop(at + 1);
    }
    if (dur > 4) {
      // Pads get a second, slightly detuned oscillator for warmth.
      const o3 = ctx.createOscillator();
      o3.type = type;
      o3.frequency.value = midiToHz(midi) * 1.004;
      o3.connect(f);
      o3.start(at);
      o3.stop(at + dur + 0.1);
    }
  }
  function drum(dest, kind, at) {
    if (kind === "low") {
      const osc = ctx.createOscillator(),
        g = ctx.createGain();
      osc.frequency.setValueAtTime(110, at);
      osc.frequency.exponentialRampToValueAtTime(42, at + 0.35);
      g.gain.setValueAtTime(0.9, at);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 0.5);
      osc.connect(g).connect(dest);
      osc.start(at);
      osc.stop(at + 0.55);
    } else burst(dest, { at, dur: 0.12, freq: 2400, q: 0.8, level: 0.25 });
  }
  function scheduleMusic(inCombat) {
    if (!track) return;
    const t = ctx.currentTime,
      { mood } = track,
      beat = 60 / mood.bpm;
    track.drums.gain.setTargetAtTime(inCombat ? 0.55 : 0, t, inCombat ? 0.4 : 2);
    while (track.nextBarAt < t + 2.5) {
      const start = track.nextBarAt;
      for (const n of composeBar(mood, track.bar, random))
        tone(track.gain, {
          midi: n.midi,
          at: start + n.beat * beat,
          dur: n.beats * beat,
          type: n.voice === "pad" ? mood.pad : mood.lead,
          level: n.voice === "pad" ? 0.13 : 0.14,
          cutoff: n.voice === "pad" ? mood.brightness : mood.brightness * 2,
        });
      for (const h of drumBar(track.bar)) drum(track.drums, h.drum, start + h.beat * beat);
      track.bar++;
      track.nextBarAt += 4 * beat;
    }
  }

  // ----- Ambience -----
  const layers = {}; // name → gain node of a running loop
  function loop(name, build) {
    if (layers[name]) return layers[name];
    const g = ctx.createGain();
    g.gain.value = 0;
    g.connect(ambienceBus);
    build(g);
    return (layers[name] = g);
  }
  const noiseLoop = (dest, type, freq, q) => {
    const src = ctx.createBufferSource(),
      f = ctx.createBiquadFilter();
    src.buffer = noise;
    src.loop = true;
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    src.connect(f).connect(dest);
    src.start();
    return f;
  };
  const builders = {
    wind: (g) => {
      const f = noiseLoop(g, "bandpass", 500, 0.7),
        lfo = ctx.createOscillator(),
        depth = ctx.createGain();
      lfo.frequency.value = 0.07;
      depth.gain.value = 300;
      lfo.connect(depth).connect(f.frequency);
      lfo.start();
    },
    rumble: (g) => noiseLoop(g, "lowpass", 120, 0.5),
    shimmer: (g) => {
      const f = noiseLoop(g, "highpass", 7000, 0.5),
        lfo = ctx.createOscillator(),
        depth = ctx.createGain(),
        mod = ctx.createGain();
      mod.gain.value = 0.5;
      lfo.frequency.value = 0.2;
      depth.gain.value = 0.5;
      f.disconnect();
      f.connect(mod).connect(g);
      lfo.connect(depth).connect(mod.gain);
      lfo.start();
    },
    crickets: () => {},
    birds: () => {},
    frogs: () => {},
    drips: () => {},
  };
  // Occasional sounds, rolled each update: a bird's chirp, a cricket's trill, a frog, a drip.
  const occasional = {
    birds: (g, at) => {
      const n = 2 + Math.floor(random() * 4),
        base = 2600 + random() * 1600;
      for (let i = 0; i < n; i++) {
        const osc = ctx.createOscillator(),
          e = ctx.createGain(),
          s = at + i * (0.09 + random() * 0.05);
        osc.frequency.setValueAtTime(base, s);
        osc.frequency.exponentialRampToValueAtTime(base * (1.3 + random() * 0.4), s + 0.06);
        e.gain.setValueAtTime(0.0001, s);
        e.gain.exponentialRampToValueAtTime(0.06, s + 0.01);
        e.gain.exponentialRampToValueAtTime(0.0001, s + 0.08);
        osc.connect(e).connect(g);
        osc.start(s);
        osc.stop(s + 0.1);
      }
    },
    crickets: (g, at) => {
      const osc = ctx.createOscillator(),
        e = ctx.createGain(),
        am = ctx.createOscillator(),
        amGain = ctx.createGain();
      osc.frequency.value = 4400 + random() * 500;
      am.frequency.value = 28;
      amGain.gain.value = 0.02;
      e.gain.value = 0;
      am.connect(amGain).connect(e.gain);
      e.gain.setValueAtTime(0.02, at);
      e.gain.setValueAtTime(0, at + 0.6 + random() * 0.6);
      osc.connect(e).connect(g);
      for (const o of [osc, am]) {
        o.start(at);
        o.stop(at + 1.3);
      }
    },
    frogs: (g, at) => {
      const osc = ctx.createOscillator(),
        e = ctx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(180 + random() * 60, at);
      osc.frequency.exponentialRampToValueAtTime(120, at + 0.18);
      e.gain.setValueAtTime(0.0001, at);
      e.gain.exponentialRampToValueAtTime(0.03, at + 0.02);
      e.gain.exponentialRampToValueAtTime(0.0001, at + 0.2);
      const f = ctx.createBiquadFilter();
      f.frequency.value = 700;
      osc.connect(f).connect(e).connect(g);
      osc.start(at);
      osc.stop(at + 0.25);
    },
    drips: (g, at) => {
      const osc = ctx.createOscillator(),
        e = ctx.createGain(),
        pitch = 900 + random() * 900;
      osc.frequency.setValueAtTime(pitch, at);
      osc.frequency.exponentialRampToValueAtTime(pitch * 1.8, at + 0.05);
      e.gain.setValueAtTime(0.05, at);
      e.gain.exponentialRampToValueAtTime(0.0001, at + 0.18);
      osc.connect(e).connect(g);
      e.connect(reverb);
      osc.start(at);
      osc.stop(at + 0.2);
    },
  };
  const CHANCE = { birds: 0.35, crickets: 0.5, frogs: 0.3, drips: 0.25 };
  function updateAmbience(mood, dt) {
    const t = ctx.currentTime,
      want = mood.ambience;
    for (const name of Object.keys(builders)) {
      const level = want[name] ?? 0;
      if (!level && !layers[name]) continue;
      const g = loop(name, builders[name]);
      g.gain.setTargetAtTime(level * (name in occasional ? 1 : 0.5), t, 1.5);
      if (name in occasional && level && random() < CHANCE[name] * level * dt) occasional[name](g, t + random() * 0.2);
    }
  }

  // ----- Effects -----
  function burst(dest, { at = ctx.currentTime, dur = 0.15, freq = 1200, q = 1, level = 0.5, type = "bandpass" }) {
    const src = ctx.createBufferSource(),
      f = ctx.createBiquadFilter(),
      g = ctx.createGain();
    src.buffer = noise;
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    g.gain.setValueAtTime(level, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    src.connect(f).connect(g).connect(dest);
    src.start(at, random() * 1.5);
    src.stop(at + dur + 0.05);
  }
  function notes(list, { type = "triangle", level = 0.18, step = 0.11, dur = 0.5 } = {}) {
    const at = ctx.currentTime;
    list.forEach((midi, i) => tone(effectsBus, { midi, at: at + i * step, dur, type, level, cutoff: 5000 }));
  }
  const EFFECTS = {
    swing: () => burst(effectsBus, { dur: 0.16, freq: 1800, q: 1.4, level: 0.35 }),
    impact: () => {
      burst(effectsBus, { dur: 0.12, freq: 500, q: 0.8, level: 0.6 });
      drum(effectsBus, "low", ctx.currentTime);
    },
    spell: () => {
      const at = ctx.currentTime,
        osc = ctx.createOscillator(),
        g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(400, at);
      osc.frequency.exponentialRampToValueAtTime(1400, at + 0.3);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(0.18, at + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 0.4);
      osc.connect(g).connect(effectsBus);
      g.connect(reverb);
      osc.start(at);
      osc.stop(at + 0.45);
      burst(effectsBus, { at, dur: 0.35, freq: 3000, q: 2, level: 0.12 });
    },
    defeat: () => burst(effectsBus, { dur: 0.4, freq: 200, q: 0.6, level: 0.5, type: "lowpass" }),
    coins: () => notes([88, 93], { type: "sine", level: 0.12, step: 0.07, dur: 0.25 }),
    loot: () => notes([76, 81, 88], { type: "triangle", level: 0.12, step: 0.06, dur: 0.3 }),
    level: () => notes([62, 66, 69, 74, 78, 81], { type: "triangle", level: 0.16, step: 0.1, dur: 0.9 }),
    quest: () => notes([67, 71, 74, 79], { type: "triangle", level: 0.15, step: 0.12, dur: 0.8 }),
    achievement: () => notes([74, 79, 83, 86], { type: "sine", level: 0.15, step: 0.09, dur: 1.2 }),
    warning: () => {
      const at = ctx.currentTime;
      for (let i = 0; i < 2; i++) tone(effectsBus, { midi: 50, at: at + i * 0.22, dur: 0.2, type: "sawtooth", level: 0.12, cutoff: 900 });
    },
    death: () => notes([57, 53, 50, 45], { type: "sine", level: 0.16, step: 0.35, dur: 1.4 }),
  };

  // ----- Following the game -----
  let last = null,
    lastUpdate = ctx.currentTime;
  const seen = new Set(),
    struck = new Set(); // creatures this player has hit, for the "defeated" sound
  function update(state, place) {
    if (ctx.state !== "running") return;
    const self = state?.self;
    if (!self) return;
    const name = moodFor(place);
    if (!track || track.name !== name) startTrack(name);
    const t = ctx.currentTime,
      dt = Math.min(1, t - lastUpdate);
    lastUpdate = t;
    scheduleMusic(!!self.inCombat);
    updateAmbience(track.mood, dt);
    // Effects from what changed since last time.
    const now = {
      level: self.level,
      coins: self.coins,
      items: self.inventory?.length ?? 0,
      dead: !!self.dead,
      questsDone: Object.values(self.quests ?? {}).filter((q) => q.status === "complete").length,
    };
    for (const effect of changes(last, now)) EFFECTS[effect]();
    last = now;
    for (const e of state.events ?? []) {
      if (seen.has(e.id)) continue;
      seen.add(e.id);
      if (seen.size > 300) seen.delete(seen.values().next().value);
      const effect = eventEffect(e, self.id, struck);
      if (effect) EFFECTS[effect]();
    }
  }
  // Browsers only allow sound after the player clicks or presses a key.
  function unlock() {
    if (ctx.state === "suspended") ctx.resume();
  }
  return {
    context: ctx,
    update,
    unlock,
    play: (name) => EFFECTS[name]?.(),
    volumes: () => ({ ...volumes }),
    setVolume(name, value) {
      volumes[name] = Math.max(0, Math.min(1, value));
      saveVolumes(volumes);
      applyVolumes();
    },
    // For recordings and tests: play a mood for a while without the game.
    preview(name, inCombat = false) {
      startTrack(name);
      scheduleMusic(inCombat);
      updateAmbience(track.mood, 0.5);
      return () => {
        scheduleMusic(inCombat);
        updateAmbience(track.mood, 0.25);
      };
    },
  };
}

function noiseBuffer(ctx) {
  const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate),
    d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}
function impulse(ctx, seconds, decay) {
  const n = Math.floor(ctx.sampleRate * seconds),
    b = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** decay;
  }
  return b;
}
