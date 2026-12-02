import test from "node:test";
import assert from "node:assert/strict";
import { MOODS, moodFor, chordFor, composeBar, drumBar, rng, midiToHz, changes, eventEffect, loadVolumes, DEFAULT_VOLUMES } from "../public/audio.js";
import { ZONES } from "../public/terrain.js";

test("every zone has its own mood, and dungeons and raids have darker ones", () => {
  for (const zone of Object.keys(ZONES)) {
    assert.equal(moodFor({ zone }), zone, zone);
    const m = MOODS[zone];
    assert.ok(m.bpm >= 40 && m.bpm <= 90 && m.root >= 55 && m.root <= 72, zone);
  }
  assert.equal(moodFor({ zone: "stillwood", instance: "hollow-crypt:1" }), "dungeon");
  assert.equal(moodFor({ zone: "reach", instance: "sundered-spire:1", raid: true }), "raid");
  assert.equal(moodFor({ zone: "nowhere" }), "stillwood");
  assert.ok(MOODS.dungeon.brightness < MOODS.stillwood.brightness && MOODS.raid.bpm < MOODS.downs.bpm);
});

test("music follows each mood's key: chords and melodies stay in the scale", () => {
  const scales = { major: [0, 2, 4, 5, 7, 9, 11], mixolydian: [0, 2, 4, 5, 7, 9, 10], lydian: [0, 2, 4, 6, 7, 9, 11], dorian: [0, 2, 3, 5, 7, 9, 10], minor: [0, 2, 3, 5, 7, 8, 10], phrygian: [0, 1, 3, 5, 7, 8, 10] };
  assert.deepEqual(chordFor(MOODS.stillwood, 0), [50, 54, 57], "the Stillwood opens on D major");
  for (const [name, m] of Object.entries(MOODS)) {
    const inKey = (midi) => scales[m.mode].includes((((midi - m.root) % 12) + 12) % 12);
    const random = rng(3);
    for (let bar = 0; bar < 16; bar++) {
      const notes = composeBar(m, bar, random);
      for (const n of notes) {
        assert.ok(inKey(n.midi), `${name} bar ${bar}: ${n.midi} is in the key`);
        assert.ok(n.beat >= 0 && n.beat < 4 && n.beats > 0);
      }
      // Pads change every two bars; the pluck is sparse.
      assert.equal(notes.filter((n) => n.voice === "pad").length, bar % 2 === 0 ? 3 : 0);
      assert.ok(notes.filter((n) => n.voice === "lead").length <= 4);
    }
  }
});

test("the same seed plays the same music, so recordings and tests repeat", () => {
  const a = Array.from({ length: 8 }, (_, bar) => composeBar(MOODS.frost, bar, rng(42))),
    b = Array.from({ length: 8 }, (_, bar) => composeBar(MOODS.frost, bar, rng(42)));
  assert.deepEqual(a, b);
  assert.equal(midiToHz(69), 440);
  assert.equal(drumBar(0).length, 4);
  assert.ok(drumBar(3).length > 4, "a fill every fourth bar");
});

test("sound effects follow the player: level, quest, gold, loot, death, and their own blows", () => {
  const base = { level: 5, coins: 10, items: 2, dead: false, questsDone: 1 };
  assert.deepEqual(changes(null, base), [], "nothing on the first update");
  assert.deepEqual(changes(base, { ...base, level: 6, questsDone: 2 }), ["level"], "a level-up drowns out the quest it came from");
  assert.deepEqual(changes(base, { ...base, questsDone: 2, coins: 30, items: 3 }), ["quest", "coins", "loot"]);
  assert.deepEqual(changes(base, { ...base, dead: true }), ["death"]);
  const struck = new Set();
  assert.equal(eventEffect({ kind: "strike", from: "me", target: "wolf", swing: true }, "me", struck), "swing");
  assert.equal(eventEffect({ kind: "strike", from: "me", target: "bear" }, "me", struck), "spell");
  assert.equal(eventEffect({ kind: "strike", from: "you", target: "boar" }, "me", struck), null, "someone else's blows are quiet");
  assert.equal(eventEffect({ kind: "death", target: "wolf" }, "me", struck), "defeat", "a creature you hit falls");
  assert.equal(eventEffect({ kind: "death", target: "boar" }, "me", struck), null);
  assert.equal(eventEffect({ kind: "hit", to: "me" }, "me", struck), "impact");
  assert.equal(eventEffect({ kind: "achievement", to: "me" }, "me", struck), "achievement");
  assert.equal(eventEffect({ kind: "telegraph" }, "me", struck), "warning");
});

test("volume settings load safely, even from broken or missing storage", () => {
  assert.deepEqual(loadVolumes(null), DEFAULT_VOLUMES);
  assert.deepEqual(loadVolumes({ getItem: () => "{not json" }), DEFAULT_VOLUMES);
  assert.deepEqual(loadVolumes({ getItem: () => { throw Error("blocked"); } }), DEFAULT_VOLUMES);
  assert.deepEqual(loadVolumes({ getItem: () => '{"music":0.2,"effects":7,"master":"x"}' }), { ...DEFAULT_VOLUMES, music: 0.2, effects: 1 });
});
