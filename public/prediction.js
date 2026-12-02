// Your own character moves on screen the moment you press a key, instead of waiting for the
// server's next update (HW-151). The server stays in charge: every update it sends is compared
// with where this screen had you at the moment the server saw your input, and any difference
// (a wall, a house, the free edition's border, a slower connection) is eased away over a few
// frames. Big differences, such as a waystone, a caravan or a respawn, jump straight there.
const HISTORY_MS = 2000,
  SNAP = 5,
  EASE = 6;

export function createPredictor() {
  let pos = null,
    history = [],
    pending = { x: 0, z: 0 };
  const reset = (x, z) => {
    pos = { x, z };
    history = [];
    pending = { x: 0, z: 0 };
  };
  return {
    get pos() {
      return pos;
    },
    reset,
    // Move by this frame's input (a vector of length ≤ 1), sliding along anything `canStand`
    // rules out just as the server does, and ease out part of any correction.
    step(now, dt, input, speed, canStand = () => true) {
      if (!pos) return null;
      const length = Math.max(1, Math.hypot(input.x, input.z)),
        nx = pos.x + (input.x / length) * speed * dt,
        nz = pos.z + (input.z / length) * speed * dt;
      if (canStand(nx, nz)) (pos.x = nx), (pos.z = nz);
      else if (canStand(nx, pos.z)) pos.x = nx;
      else if (canStand(pos.x, nz)) pos.z = nz;
      const k = Math.min(1, dt * EASE),
        cx = pending.x * k,
        cz = pending.z * k;
      pending.x -= cx;
      pending.z -= cz;
      pos.x += cx;
      pos.z += cz;
      for (const h of history) (h.x += cx), (h.z += cz);
      history.push({ t: now, x: pos.x, z: pos.z });
      while (history.length && history[0].t < now - HISTORY_MS) history.shift();
      return pos;
    },
    // The server says you are at (x, z); it reflects your input from about `lag` ms ago.
    server(x, z, now, lag) {
      if (!pos) return reset(x, z);
      const at = now - lag;
      let then = history[0] ?? pos;
      for (const h of history) if (h.t <= at) then = h;
      const ex = x - then.x,
        ez = z - then.z;
      if (Math.hypot(ex, ez) > SNAP) return reset(x, z);
      pending = { x: ex, z: ez };
    },
  };
}
