// “松鼠听见了”：全体玩家共推的那条路。中文首页、英文首页都用这一份；每天抄数的脚本（官网仓库 .github/bar/）也用里头的 tally。
// 数从两处来：bar.json 是到昨天为止的正式总数（跟网页放一起，一定打得开）；今天的问记数后端，问不到就只写昨天的。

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

const TEXT = {
  zh: {
    stops: [["鼠镇", "你在这儿造孽"], ["林子边", "放出松鼠的黑影"], ["第一棵橡树", "放出松鼠长什么样：三种毛色，能转着看"], ["树上的城", "放出树屋、吊桥、树洞粮仓三张大图"], ["松鼠下树了", "放出一段 20 秒的实机片子"], ["松鼠进了鼠镇", "试玩版里真来一只松鼠，宣布松鼠 DLC"]],
    num: n => Math.round(n).toLocaleString("zh-CN"),
    all: n => `全体玩家一共让鼠镇疼了 ${n} 点`,
    far: (s, n) => `下一站：${s}，还差 ${n} 点`,
    full: s => `传到了：${s}，马上放出来`,
    first: s => `下一站：${s}，先听 7 天再定有多远`,
    later: s => `下一站：${s}，还在准备，这几天疼的照样算`,
    done: "整片林子都听见了",
    open: "已放出",
    now: t => `数到 ${t}，开着这一页，每半分钟再数一遍。`,
    old: d => `记数的机器这会儿问不到，这是 ${d}的数。`,
    till: d => `数到 ${d}。`,
    cap: n => `今天的量推满了：一天最多走一站路的七分之一，多出来的 ${n} 点留到明天。`,
    none: "这会儿数不出来，过一会儿再来看。",
    day: d => { const [, m, x] = d.split("-"); return `${+m} 月 ${+x} 日`; },
    time: d => d.toLocaleTimeString("zh-CN", {hour: "2-digit", minute: "2-digit", hour12: false}),
  },
  en: {
    stops: [["Rat town", "This is where you do your worst"], ["The edge of the woods", "Unlocks: a squirrel in silhouette"], ["The first oak", "Unlocks: what a squirrel looks like, three coats, turn it around"], ["The town in the trees", "Unlocks: three big pictures of tree houses, rope bridges and hollow-trunk granaries"], ["The squirrels climb down", "Unlocks: 20 seconds of gameplay footage"], ["The squirrels enter the rat town", "Unlocks: a real squirrel in the demo, and the squirrel DLC is announced"]],
    num: n => Math.round(n).toLocaleString("en-US"),
    all: n => `Players have put the rat town through ${n} points of pain`,
    far: (s, n) => `${n} more to reach ${s}`,
    full: s => `The screams have reached ${s}. Opening soon`,
    first: s => `Next, ${s}. We listen for 7 days, then set how far it is`,
    later: s => `Next, ${s}. Still being prepared, and every scream counts`,
    done: "The whole forest has heard",
    open: "Unlocked",
    now: t => `Counted at ${t}. With this page open, it counts again every half minute.`,
    old: d => `The counter can't be reached right now. This is the number from ${d}.`,
    till: d => `Counted up to ${d}.`,
    cap: n => `Today's limit is reached: one day can cover at most a seventh of the way to a stop. The extra ${n} points carry over to tomorrow.`,
    none: "The count can't be shown right now. Try again in a while.",
    day: d => new Date(d).toLocaleDateString("en-US", {month: "long", day: "numeric", timeZone: "UTC"}),
    time: d => d.toLocaleTimeString("en-US", {hour: "2-digit", minute: "2-digit"}),
  },
};

// ---------- 惨叫的声波 ----------
// 一根根竖线，离鼠镇越近越响。样子是固定的，只有“传到哪儿”跟着数走。横的给电脑，竖的给手机。
const BARS = 260;
function wave(upright) {
  const loud = [...Array(BARS)].map((_, i) => {
    const r = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1, burst = .42 + .58 * Math.pow(.5 + .5 * Math.sin(i * .23) * Math.sin(i * .071 + 1.2), 1.3);
    return Math.max(6, 100 * (.3 + .7 * r) * burst * (1 - .35 * i / BARS));
  });
  const line = hs => hs.map((h, i) => { const at = i * 5 + 2.5, a = (50 - h / 2).toFixed(1), b = (50 + h / 2).toFixed(1); return upright ? `M${a} ${at}H${b}` : `M${at} ${a}V${b}`; }).join("");
  const box = upright ? `0 0 100 ${BARS * 5}` : `0 0 ${BARS * 5} 100`;
  return [["hush", loud.map(() => 5)], ["loud", loud]].map(([c, hs]) => `<svg class="${c}" viewBox="${box}" preserveAspectRatio="none" aria-hidden="true"><path d="${line(hs)}"/></svg>`).join("") + "<i></i>";
}

const el = (tag, cls = "", text = "") => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

/** 在 root 里画那条路。say 是写总数的那句，asof 是写数到几点的那句，shown 是放已放出内容的地方。get 换成假的可以拿假数试样子。 */
export async function start(root, {lang = "zh", bar: barUrl = new URL("../bar.json", import.meta.url), say, asof, shown, get = fetch}) {
  const L = TEXT[lang], art = name => new URL(name, import.meta.url).href;
  const list = el("ol", "stops in"), strip = el("div", "wave"), tall = matchMedia("(max-width:760px)");
  L.stops.forEach(([name, gives], k) => {
    const li = el("li"), img = el("img"); img.src = art(`s${k}.webp`); img.alt = ""; img.className = "a" + k;
    const pic = el("div", "pic2"), words = el("div", "words"); pic.append(img); words.append(el("h3", "", name), el("p", "", gives), el("strong"));
    li.append(pic, words); list.append(li);
  });
  list.append(strip); root.replaceChildren(list);
  const stops = [...list.querySelectorAll("li")];

  const read = async url => { const r = await get(url, {cache: "no-cache"}); if (!r.ok) throw new Error(r.status); return r.json(); };
  let bar = null, live = null, seen = null, at = {at: 0, part: null}, first = true;

  function draw() {   // 传到哪儿：站在哪一格的正中，按真排出来的位置量，横竖都对
    if (strip.dataset.tall !== String(tall.matches)) { strip.dataset.tall = tall.matches; strip.innerHTML = wave(tall.matches); }
    const o = strip.getBoundingClientRect(), mid = stops.map(li => { const b = li.getBoundingClientRect(); return tall.matches ? (b.top + b.height / 2 - o.top) / o.height : (b.left + b.width / 2 - o.left) / o.width; });
    const k = at.at, part = at.part ?? .3;
    strip.style.setProperty("--p", k >= bar.tiers.length ? 1 : mid[k] + (mid[k + 1] - mid[k]) * part);
    strip.classList.toggle("lost", at.part === null && k < bar.tiers.length);
  }

  function show() {
    const t = live ? tally(bar, live.days, live.today) : {total: bar.total, left: bar.left || 0};
    at = where(bar, t.total);
    const T = bar.tiers, to = T[at.at], num = L.num;
    const told = !to ? L.done : at.part === null ? (at.at ? L.later : L.first)(to[lang]) : at.far > 0 ? L.far(to[lang], num(at.far)) : L.full(to[lang]);
    say.replaceChildren(el("span", "", L.all(num(t.total))), el("span", "", told));
    const capped = live && bar.most > 0 && t.left > 0;
    asof.textContent = (live ? L.now(L.time(seen)) : bar.api ? L.old(L.day(bar.asof)) : L.till(L.day(bar.asof))) + (capped ? (lang === "en" ? " " : "") + L.cap(num(t.left)) : "");
    stops.forEach((li, k) => {
      const tier = T[k - 1], state = !k ? "home" : tier.open ? "open" : k - 1 === at.at ? "next" : "later";
      li.className = state;
      li.querySelector("strong").textContent = state === "open" ? L.open : "";
      const here = tier?.open && tier.show?.here, pic = li.firstChild;
      if (here && pic.children.length === 1) { const i = el("img", "a" + k); i.src = new URL(here, barUrl).href; i.alt = ""; pic.append(i); }
    });
    if (shown) {
      const open = T.map((t, k) => ({...t, k})).filter(t => t.open && t.show).reverse();
      if (shown.children.length !== open.length) shown.replaceChildren(...open.map(t => {
        const f = el("figure"), i = el("img"); i.src = new URL(t.show.img, barUrl).href; i.alt = t.show[lang + "Alt"] || ""; i.loading = "lazy";
        const c = el("figcaption"); c.append(el("b", "", L.stops[t.k + 1][0]), el("span", "", t.show[lang])); f.append(i, c); return f;
      }));
    }
    draw();
    if (first) { first = false; void strip.offsetWidth; strip.classList.add("go"); }   // 头一回从鼠镇那头传过来，以后数涨了接着往前挪
  }

  async function ask() {
    if (!bar.api) return;
    try { const x = await read(bar.api + "/v1/now"); live = sane(x) ? x : null; seen = new Date(); } catch { live = null; }
    show();
  }

  try { bar = await read(barUrl); } catch (e) { root.hidden = true; say.textContent = L.none; asof.textContent = ""; return; }
  await ask(); if (!live) show();
  new ResizeObserver(draw).observe(list); tall.addEventListener("change", draw);
  // 只在看得见的时候接着问，省后端的次数
  let near = false; new IntersectionObserver(e => { near = e[0].isIntersecting; }).observe(root);
  setInterval(() => { if (near && !document.hidden) ask(); }, 30000);
}
