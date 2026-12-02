import test from "node:test";
import assert from "node:assert/strict";
import { DAY_MS, dayPhase, skyAt } from "../public/sky.js";

test("the day follows the server's clock and repeats (HW-152)", () => {
  assert.equal(dayPhase(0), dayPhase(DAY_MS));
  assert.ok(Math.abs(dayPhase(DAY_MS / 4) - ((0.35 + 0.25) % 1)) < 1e-9);
  for (let t = -DAY_MS; t < 2 * DAY_MS; t += DAY_MS / 37) {
    const p = dayPhase(t);
    assert.ok(p >= 0 && p < 1, `phase ${p}`);
  }
});

test("noon is bright with the sun high; midnight is moonlit, dimmer but playable, with stars", () => {
  const noon = skyAt(0.5),
    night = skyAt(0);
  assert.ok(noon.day && !night.day);
  assert.ok(noon.light[1] > 0.7, "the sun is high at noon");
  assert.ok(night.light[1] > 0.1, "the moon is above the horizon, so shadows still fall the right way");
  assert.ok(noon.sunIntensity > 3 && night.sunIntensity < 1.2 && night.hemiIntensity >= 0.6);
  assert.equal(noon.stars, 0);
  assert.equal(night.stars, 1);
});

test("light changes smoothly through the whole day", () => {
  let prev = skyAt(0);
  for (let i = 1; i <= 400; i++) {
    const s = skyAt(i / 400);
    assert.ok(Math.abs(s.sunIntensity - prev.sunIntensity) < 0.2, `no jump in sunlight at ${i / 400}`);
    assert.ok(Math.abs(s.light[1]) <= 1 && s.light[1] > 0);
    prev = s;
  }
});
