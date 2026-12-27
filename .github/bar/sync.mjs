// 每天 UTC 过零点后把昨天及之前已走完的日子从记数后端抄进 bar.json（跟前端共用 heard.js 里的 tally / sane）。
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { tally, sane } from "../../heard/heard.js";

const DAY = 86400000;
const dryRun = process.argv.includes("--dry-run");
const barPath = fileURLToPath(new URL("../../bar.json", import.meta.url));
const raw = fs.readFileSync(barPath, "utf8");
const bar = JSON.parse(raw);

if (!bar.api || !/^https:\/\//.test(bar.api)) {
  console.log("bar.json 未填 https api，跳过抄数。");
  process.exit(0);
}

async function fetchNow(url) {
  let lastErr;
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      lastErr = e;
      if (i < 2) await new Promise(r => setTimeout(r, 2000 * (i + 1)));
    }
  }
  throw lastErr;
}

const endpoint = bar.api.replace(/\/$/, "") + "/v1/now";
const live = await fetchNow(endpoint);
if (!sane(live)) {
  throw new Error("后端 /v1/now 返回格式未通过校验");
}

const localYesterday = new Date(Date.now() - DAY).toISOString().slice(0, 10);
const serverYesterday = new Date(Date.parse(live.today) - DAY).toISOString().slice(0, 10);
const settleTo = localYesterday < serverYesterday ? localYesterday : serverYesterday;

if (bar.asof >= settleTo) {
  console.log(`bar.json 已抄到 ${bar.asof}（当前可结算至 ${settleTo}），无需更新。`);
  process.exit(0);
}

const res = tally(bar, live.days, settleTo);
const nextBar = {
  ...bar,
  asof: res.asof,
  total: res.total,
  left: res.left,
};

const out = JSON.stringify(nextBar, null, 2) + "\n";
console.log(`抄数完成：asof ${bar.asof} -> ${nextBar.asof}, total ${bar.total} -> ${nextBar.total}, left ${bar.left || 0} -> ${nextBar.left}`);

if (!dryRun && out !== raw) {
  fs.writeFileSync(barPath, out, "utf8");
}
