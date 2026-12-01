// Renders the trailer's text: caption overlays (transparent PNGs), the title and end cards, and
// the press-kit wordmark. Usage: node tools/trailer/cards.cjs <outDir>
const { chromium } = require("playwright");
const OUT = process.argv[2] ?? "dist/trailer/cards";
require("node:fs").mkdirSync(OUT, { recursive: true });
const NAME = "WAYHALLOW";
const style = `
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1280px; height: 720px; background: transparent; font-family: "DejaVu Serif", Georgia, serif; }
  .cap { position: absolute; left: 0; right: 0; bottom: 0; height: 230px; padding: 0 72px 58px;
         display: flex; flex-direction: column; justify-content: flex-end;
         background: linear-gradient(to top, rgba(8,6,3,.82), rgba(8,6,3,.45) 55%, rgba(8,6,3,0)); }
  .cap h1 { color: #f3d98c; font-size: 46px; letter-spacing: .5px; text-shadow: 0 2px 10px rgba(0,0,0,.8); }
  .cap p { color: #efe6cf; font-size: 23px; margin-top: 10px; text-shadow: 0 2px 8px rgba(0,0,0,.9); }
  .card { width: 1280px; height: 720px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
          background: radial-gradient(ellipse at center, #2a2013 0%, #120d07 70%, #070503 100%); color: #efe6cf; }
  .card.over { background: radial-gradient(ellipse at center, rgba(10,8,4,.35) 0%, rgba(10,8,4,.75) 75%); }
  .card h1 { font-size: 112px; color: #f3d98c; letter-spacing: 6px; text-shadow: 0 4px 24px rgba(0,0,0,.9); }
  .card .rule { width: 340px; height: 2px; background: linear-gradient(90deg, transparent, #d9b465, transparent); margin: 22px 0; }
  .card p { font-size: 28px; text-shadow: 0 2px 10px rgba(0,0,0,.9); }
  .card small { display: block; font-size: 22px; color: #c9b98f; margin-top: 14px; }
  .card .cta { margin-top: 30px; font-size: 30px; color: #f3d98c; border: 2px solid #d9b465; padding: 12px 30px; border-radius: 999px; }
`;
const caps = {
  "cap-intro": ["An original online fantasy RPG", "for you and your friends"],
  "cap-stillwood": ["Begin in the Stillwood", "Four classes · two factions · quests from your first step"],
  "cap-zones": ["Nine zones to explore", "From quiet woods and amber downs to frozen vales"],
  "cap-ring": ["The Outer Ring", "Lava fields, haunted woods, burning dunes and fallen stars · levels 20–30"],
  "cap-dungeons": ["Nine dungeons", "Your own copy for your group · bosses to outwit · Epic loot"],
  "cap-raids": ["Two ten-player raids", "The Sundered Spire and the Molten Crown"],
  "cap-systems": ["Professions, guilds, mail, trading", "and 25 achievements, with titles to show for them"],
  "cap-host": ["Your world, your rules", "Host it on your own computer, or join a friend’s"],
};
const cards = {
  title: `<div class="card over"><h1>${NAME}</h1><div class="rule"></div><p>An original online fantasy RPG</p></div>`,
  end: `<div class="card"><h1>${NAME}</h1><div class="rule"></div><p>Free edition for macOS, Windows and Linux</p><div class="cta">github.com/drakeg/hearthwild</div><small>Open source · MIT · Early access</small></div>`,
};
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1280, height: 720 } });
  for (const [name, [h, p]] of Object.entries(caps)) {
    await pg.setContent(`<style>${style}</style><div class="cap"><h1>${h}</h1><p>${p}</p></div>`);
    await pg.screenshot({ path: `${OUT}/${name}.png`, omitBackground: true });
  }
  for (const [name, html] of Object.entries(cards)) {
    await pg.setContent(`<style>${style}</style>${html}`);
    await pg.screenshot({ path: `${OUT}/${name}.png`, omitBackground: name === "title" });
  }
  await pg.setViewportSize({ width: 1400, height: 360 });
  await pg.setContent(`<style>html,body{margin:0;background:transparent}div{width:1400px;height:360px;display:flex;align-items:center;justify-content:center;font-family:"DejaVu Serif",serif;font-weight:bold;font-size:150px;letter-spacing:8px;color:#f3d98c;text-shadow:0 4px 18px rgba(0,0,0,.55)}</style><div>${NAME}</div>`);
  await pg.screenshot({ path: `${OUT}/wordmark.png`, omitBackground: true });
  await b.close();
})();
