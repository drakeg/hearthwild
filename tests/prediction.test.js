import test from "node:test";
import assert from "node:assert/strict";
import { createPredictor } from "../public/prediction.js";

// Simulates 60 fps on screen, a server ticking at 20 per second that sees input `lag` ms late.
function run({ seconds = 2, lag = 250, wallAt = Infinity } = {}) {
  const p = createPredictor(),
    dt = 1 / 60,
    steps = [];
  let server = { x: 0, z: 0 },
    t = 0;
  p.server(0, 0, 0, lag);
  for (let frame = 0; frame < seconds * 60; frame++) {
    t += dt * 1000;
    const before = p.pos.z;
    p.step(t, dt, { x: 0, z: 1 }, 5, (x, z) => z <= wallAt);
    steps.push(p.pos.z - before);
    // The server moved by input from `lag` ms ago and stops at the wall.
    if (frame % 3 === 0) {
      server.z = Math.min(wallAt, Math.max(0, ((t - lag) / 1000) * 5));
      if (frame % 9 === 0) p.server(server.x, server.z, t, lag);
    }
  }
  return { p, steps, server };
}

test("your character moves smoothly at full speed straight away (HW-151)", () => {
  const { steps, p } = run();
  const tail = steps.slice(30);
  for (const s of tail) assert.ok(Math.abs(s - 5 / 60) < 0.02, `step ${s} near ${5 / 60}`);
  assert.ok(Math.abs(p.pos.z - 10) < 0.5, `about 10 m after 2 s at 5 m/s, got ${p.pos.z}`);
});

test("the server still decides: a wall it stops you at pulls you back", () => {
  const { p } = run({ seconds: 3, wallAt: 4 });
  assert.ok(Math.abs(p.pos.z - 4) < 0.6, `held near the wall at 4, got ${p.pos.z}`);
});

test("a big jump, such as a waystone, moves you there at once", () => {
  const p = createPredictor();
  p.server(0, 0, 0, 200);
  p.step(16, 0.016, { x: 0, z: 0 }, 5);
  p.server(120, -40, 400, 200);
  assert.deepEqual(p.pos, { x: 120, z: -40 });
});
