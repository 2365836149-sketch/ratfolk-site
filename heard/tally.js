// “松鼠听见了”的算法：全体玩家推了多少、走到第几站。官网页面（heard.js）和自动抄数（官网仓库 .github/bar/bar.mjs）用同一份，免得两边算出两个数。
// 首页那条路没开的时候这个文件也要在，抄数靠它。

const DAY = 86400000, next = day => new Date(Date.parse(day) + DAY).toISOString().slice(0, 10);

/** 把 asof 以后的每一天加进总数：一天最多推 most（0 是不封顶），多出来的挪到下一天。没报数的日子也要走一遍，欠着的还得推。 */
export function tally(bar, days, today) {
  let {total, asof, most = 0, left = 0} = bar;
  const got = new Map(days.map(d => [d.day, d])), steps = [];
  for (let day = next(asof); day <= today && steps.length < 400; day = next(day)) {
    const d = got.get(day) || {day, points: 0, players: 0, minutes: 0}, pool = left + d.points, moved = most > 0 ? Math.min(most, pool) : pool;
    total += moved; left = pool - moved; asof = day;
    steps.push({...d, most, moved, left});
  }
  return {total, left, asof, steps};
}

/** 后端回的东西像不像样：别家机器上的数，不像样就当没问到。 */
export const sane = x => /^\d{4}-\d\d-\d\d$/.test(x?.today) && Array.isArray(x.days) && x.days.every(d => /^\d{4}-\d\d-\d\d$/.test(d?.day) && [d.points, d.players, d.minutes].every(n => Number.isSafeInteger(n) && n >= 0 && n < 1e10));

/** 走到第几站了：at 是正要去的那一站（全开了是站数），part 是这一段走了几成，far 还差多少。part 为 null 是这一站有多远还没定。 */
export function where(bar, total) {
  const T = bar.tiers, at = T.findIndex(t => !t.open);
  if (at < 0) return {at: T.length, part: 0, far: 0};
  if (!(T[at].at > 0)) return {at, part: null, far: null};
  const from = at ? T[at - 1].at : 0;
  return {at, part: Math.max(0, Math.min(1, (total - from) / (T[at].at - from))), far: Math.max(0, T[at].at - total)};
}
