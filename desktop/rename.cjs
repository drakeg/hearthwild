// Hearthwild was renamed Wayhallow (HW-143). The desktop app keeps its world, settings and
// sign-ins in a folder named after the app, so on the first launch under the new name this copies
// the old folder across. The old folder stays as a backup, with a note saying where things went.
// Lock files are not copied: they belong to the process that made them.
// The new folder may already exist before this runs (made by an earlier launch, or by the system),
// so the test is whether it holds a world yet, not whether the folder exists (HW-150). A world
// already in the new folder is never replaced, and files already there are kept.
const fs = require("node:fs"),
  path = require("node:path");

const SKIP = /^(SingletonLock|SingletonCookie|SingletonSocket|server\.lock|lockfile)$/;

function migrateUserData(appData, oldName, newName) {
  const from = path.join(appData, oldName),
    to = path.join(appData, newName);
  const marker = path.join(from, "MOVED-TO-WAYHALLOW.txt"),
    world = (dir) => path.join(dir, "server", "world.json");
  if (!fs.existsSync(from) || fs.existsSync(marker) || fs.existsSync(world(to))) return false;
  fs.cpSync(from, to, { recursive: true, force: false, filter: (src) => !SKIP.test(path.basename(src)) });
  fs.writeFileSync(
    marker,
    `Hearthwild is now called Wayhallow.\nYour world, settings and sign-ins were copied to:\n${to}\n\nThis folder was left as a backup. You can delete it once Wayhallow is running.\n`,
  );
  return true;
}

module.exports = { migrateUserData };
