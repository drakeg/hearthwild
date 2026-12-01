import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { World } from "../server/world.js";
import { createGameServer } from "../server/http.js";
import { DEMO, zoneAt } from "../public/world-config.js";
import { MAX_LEVEL } from "../public/terrain.js";

const hero = (w) => {
  const a = w.join({ name: "Sampler", faction: "dawnward", classId: "warrior" }),
    p = w.players.get(a.id);
  p.seen = 1000;
  return { a, p, act: (x, now = 2000) => w.act(a.token, x, now) };
};

test("the free edition caps levels at 10; the full game doesn't", () => {
  const demo = new World({}, { demo: true }),
    full = new World({});
  const d = hero(demo),
    f = hero(full);
  for (const h of [d, f]) {
    h.p.level = 9;
    h.p.xp = 0;
  }
  // Enough experience for several levels, granted through a creature kill.
  for (const [w, h] of [
    [demo, d],
    [full, f],
  ]) {
    const e = w.enemies.find((e) => e.hp > 0);
    e.level = 9;
    e.contributors = new Set([h.p.id]);
    for (let i = 0; i < 150; i++) w.defeat(e, 5000 + i);
  }
  assert.equal(d.p.level, DEMO.maxLevel);
  assert.equal(d.p.xp, 0);
  assert.ok(f.p.level > DEMO.maxLevel && f.p.level <= MAX_LEVEL);
  assert.deepEqual(demo.state(d.a.token, 0, 9000).demo, DEMO, "the client is told");
  assert.equal(full.state(f.a.token, 0, 9000).demo, null);
});

test("the free edition keeps players in its two zones: no walking out, far caravans, outer dungeons or world boss", () => {
  const w = new World({}, { demo: true }),
    h = hero(w);
  // Walk north from the Stillwood, toward Frostmere (not in the free edition).
  let z = h.p.z;
  while (zoneAt(h.p.x, z) === "stillwood") z -= 0.25;
  Object.assign(h.p, { z: z + 1, input: { x: 0, z: -1 } });
  let now = 2000;
  for (let i = 0; i < 40; i++) {
    h.p.seen = h.p.inputAt = now;
    w.tick(0.1, (now += 100));
  }
  assert.equal(zoneAt(h.p.x, h.p.z), "stillwood");
  assert.ok(h.p.messages.some((m) => /free edition ends here/.test(m.text)));
  // The Amber Downs, east, are open.
  let x = 0;
  while (zoneAt(x, 16) === "stillwood") x += 0.25;
  Object.assign(h.p, { x: x - 0.5, z: 16, input: { x: 1, z: 0 } });
  for (let i = 0; i < 20; i++) {
    h.p.seen = h.p.inputAt = now;
    w.tick(0.1, (now += 100));
  }
  assert.equal(zoneAt(h.p.x, h.p.z), "downs", "walks into the Amber Downs");
  // Caravans: Harrowford yes, Cinderhold no.
  const caravan = w.npcs.find((n) => n.id === "camp-caravan");
  Object.assign(h.p, { x: caravan.x + 1, z: caravan.z, talkedNpc: caravan.id, explored: ["Harrowford", "Cinderhold"], combatUntil: 0, coins: 100 });
  assert.throws(() => h.act({ type: "travel", to: "cinderhold" }, now), /full game/);
  assert.doesNotThrow(() => h.act({ type: "travel", to: "harrowford" }, now));
  // The Finder offers the free edition's two dungeons.
  Object.assign(h.p, { level: 10, travel: null, x: 0, z: 16 });
  assert.throws(() => h.act({ type: "finder", op: "queue", dungeons: ["drowned-chapel"] }, now), /Hollow Crypt and the Barrow/);
  assert.deepEqual(w.state(h.a.token, 0, now).self.finder.eligible, ["hollow-crypt", "harrow-barrow"]);
  w.worldBoss.wakeAt = 0;
  w.tick(0.1, now + 100);
  assert.equal(w.worldBoss.boss, null, "the world boss stays asleep");
});

test("the server reports demo mode from HEARTHWILD_DEMO or its option", async () => {
  const dir = mkdtempSync(join(tmpdir(), "hw-demo-"));
  const app = createGameServer({ dataDir: dir, demo: true });
  await new Promise((r) => app.server.listen(0, "127.0.0.1", r));
  const info = await (await fetch(`http://127.0.0.1:${app.server.address().port}/api/info`)).json();
  assert.equal(info.demo, true);
  await app.close();
  rmSync(dir, { recursive: true, force: true });
});

test("the free edition offers only its own zones' quests", () => {
  const w = new World({}, { demo: true }),
    h = hero(w),
    quests = Object.keys(w.state(h.a.token, 0, 2000).self.quests).sort();
  assert.deepEqual(quests, ["barrow-boss", "bristle-tusks", "crypt", "harrow", "seed-grain", "starleaf", "wildgrowth"]);
  // A letter for Reedwatch, in the Marsh, can't be delivered in the free edition.
  assert.ok(!quests.includes("letter-reedwatch"));
  assert.throws(() => h.act({ type: "quest", operation: "accept", quest: "letter-reedwatch" }), /full game/);
  const full = new World({}),
    f = hero(full);
  assert.ok(Object.keys(full.state(f.a.token, 0, 2000).self.quests).length > 40);
});

test("the free edition caps professions at 50 and saves founding guilds for the full game", () => {
  const w = new World({}, { demo: true }),
    h = hero(w);
  Object.assign(h.p.professions, { herbalism: 50 });
  const herb = w.resources.find((r) => r.kind === "starleaf" && !r.depleted);
  Object.assign(h.p, { x: herb.x, z: herb.z });
  h.act({ type: "gather", target: herb.id }, 3000);
  assert.equal(h.p.professions.herbalism, 50);
  const registrar = w.npcs.find((n) => n.id === "registrar");
  Object.assign(h.p, { x: registrar.x + 1, z: registrar.z, coins: 999 });
  h.act({ type: "talk", target: registrar.id }, 3100);
  assert.throws(() => h.act({ type: "guild", op: "buy-charter", name: "Free Folk" }, 3200), /full game/);
});
