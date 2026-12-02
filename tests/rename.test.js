import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const { migrateUserData } = createRequire(import.meta.url)("../desktop/rename.cjs");

test("the first Wayhallow launch copies the Hearthwild folder and keeps it as a backup", () => {
  const appData = mkdtempSync(join(tmpdir(), "wayhallow-rename-")),
    old = join(appData, "Hearthwild");
  mkdirSync(join(old, "server"), { recursive: true });
  mkdirSync(join(old, "Partitions", "hearthwild"), { recursive: true });
  writeFileSync(join(old, "server", "world.json"), '{"product":"hearthwild","players":[1]}');
  writeFileSync(join(old, "server", "server.lock"), '{"pid":1}');
  writeFileSync(join(old, "server-config.json"), '{"port":4180}');
  writeFileSync(join(old, "Partitions", "hearthwild", "Cookies"), "signed-in");
  writeFileSync(join(old, "SingletonLock"), "x");
  assert.equal(migrateUserData(appData, "Hearthwild", "Wayhallow"), true);
  const now = join(appData, "Wayhallow");
  assert.equal(readFileSync(join(now, "server", "world.json"), "utf8"), '{"product":"hearthwild","players":[1]}', "the world");
  assert.equal(readFileSync(join(now, "server-config.json"), "utf8"), '{"port":4180}', "the settings");
  assert.equal(readFileSync(join(now, "Partitions", "hearthwild", "Cookies"), "utf8"), "signed-in", "the sign-ins");
  assert.ok(!existsSync(join(now, "server", "server.lock")) && !existsSync(join(now, "SingletonLock")), "but no stale locks");
  assert.ok(existsSync(join(old, "server", "world.json")), "the old folder stays as a backup");
  assert.match(readFileSync(join(old, "MOVED-TO-WAYHALLOW.txt"), "utf8"), /now called Wayhallow/);
  // Only once: a later launch leaves the new folder alone.
  writeFileSync(join(now, "server-config.json"), '{"port":5000}');
  assert.equal(migrateUserData(appData, "Hearthwild", "Wayhallow"), false);
  assert.equal(readFileSync(join(now, "server-config.json"), "utf8"), '{"port":5000}');
  // Nothing to copy for a new player.
  assert.equal(migrateUserData(appData, "Hearthwild Demo", "Wayhallow Free"), false);
  rmSync(appData, { recursive: true, force: true });
});

test("the world still comes across when a Wayhallow folder already exists (HW-150)", () => {
  const appData = mkdtempSync(join(tmpdir(), "wayhallow-rename-")),
    old = join(appData, "Hearthwild"),
    now = join(appData, "Wayhallow");
  mkdirSync(join(old, "server"), { recursive: true });
  writeFileSync(join(old, "server", "world.json"), '{"players":["greg"]}');
  writeFileSync(join(old, "server-config.json"), '{"port":4180}');
  mkdirSync(join(now, "Crashpad"), { recursive: true });
  writeFileSync(join(now, "server-config.json"), '{"port":5000}');
  assert.equal(migrateUserData(appData, "Hearthwild", "Wayhallow"), true);
  assert.equal(readFileSync(join(now, "server", "world.json"), "utf8"), '{"players":["greg"]}', "the world");
  assert.equal(readFileSync(join(now, "server-config.json"), "utf8"), '{"port":5000}', "files already there are kept");
  // A world already in the new folder is never replaced.
  const other = mkdtempSync(join(tmpdir(), "wayhallow-rename-"));
  mkdirSync(join(other, "Hearthwild", "server"), { recursive: true });
  mkdirSync(join(other, "Wayhallow", "server"), { recursive: true });
  writeFileSync(join(other, "Hearthwild", "server", "world.json"), '{"players":["old"]}');
  writeFileSync(join(other, "Wayhallow", "server", "world.json"), '{"players":["new"]}');
  assert.equal(migrateUserData(other, "Hearthwild", "Wayhallow"), false);
  assert.equal(readFileSync(join(other, "Wayhallow", "server", "world.json"), "utf8"), '{"players":["new"]}');
  rmSync(appData, { recursive: true, force: true });
  rmSync(other, { recursive: true, force: true });
});

test("old HEARTHWILD_ settings still work after the rename", async () => {
  const { createGameServer } = await import("../server/http.js");
  const dir = mkdtempSync(join(tmpdir(), "wayhallow-env-"));
  process.env.HEARTHWILD_DEMO = "1";
  const app = createGameServer({ dataDir: dir });
  delete process.env.HEARTHWILD_DEMO;
  assert.ok(app.world.demo, "HEARTHWILD_DEMO=1 still turns on the free edition");
  await app.close();
  rmSync(dir, { recursive: true, force: true });
});
