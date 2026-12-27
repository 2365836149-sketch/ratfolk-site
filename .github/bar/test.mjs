// 自测：临时文件夹里开一个假仓库，假后端、假 GitHub、假官网都在本机，把钟一天天往前拨。不连外网。
// 用法：在官网仓库里 node .github/bar/test.mjs 。临时文件夹不删，出了毛病好翻。
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import http from 'node:http'
import { execFileSync, spawn } from 'node:child_process'

const DAY = 86_400_000, HOUR = 3_600_000, dayOf = ms => new Date(ms).toISOString().slice(0, 10)
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bar-')), bare = path.join(tmp, 'site.git'), desk = path.join(tmp, 'desk')
const quiet = { GIT_AUTHOR_NAME: 'x', GIT_AUTHOR_EMAIL: 'x@x', GIT_COMMITTER_NAME: 'x', GIT_COMMITTER_EMAIL: 'x@x', GIT_CONFIG_GLOBAL: '/dev/null' }
const git = (dir, ...a) => execFileSync('git', a, { cwd: dir, encoding: 'utf8', env: { ...process.env, ...quiet }, stdio: ['ignore', 'pipe', 'pipe'] }).trim()
let fails = 0
const ok = (yes, text) => { console.log(`  ${yes ? 'ok  ' : 'FAIL'} ${text}`); if (!yes) fails++ }

// ---------- 假仓库 ----------
fs.mkdirSync(bare); git(bare, 'init', '-q', '--bare', '-b', 'main'); git(bare, 'config', 'uploadpack.allowFilter', 'true')
git(tmp, 'clone', '-q', bare, desk); git(desk, 'checkout', '-q', '-b', 'main')
for (const f of ['heard/tally.js', '.github/bar', '.github/workflows/bar.yml']) fs.cpSync(f, path.join(desk, f), { recursive: true })
fs.mkdirSync(path.join(desk, 'pic')); fs.writeFileSync(path.join(desk, 'pic/big.bin'), Buffer.alloc(200_000, 7)); fs.writeFileSync(path.join(desk, 'index.html'), '官网')
const names = [['林子边', 'the edge of the woods'], ['第一棵橡树', 'the first oak'], ['树上的城', 'the town in the trees'], ['松鼠下树了', 'the foot of the trees'], ['松鼠进了鼠镇', 'the gates of the rat town']]
const put = (name, x) => { const f = path.join(desk, name); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, typeof x === 'string' ? x : JSON.stringify(x)) }
/** 我或者别的线程往官网推一回 */
function push(text, change) { git(desk, 'pull', '-q', '--rebase', 'origin', 'main'); change(); git(desk, 'add', '-A'); git(desk, 'commit', '-qm', text); git(desk, 'push', '-q', 'origin', 'main') }
const read = name => JSON.parse(git(bare, 'show', 'main:' + name)), log = () => git(bare, 'log', '--format=%s', 'main').split('\n')
let time = Date.UTC(2027, 0, 9, 12)
put('bar.json', { api: '', asof: '2027-01-09', total: 0, most: 0, left: 0, tiers: names.map(([zh, en]) => ({ zh, en, at: 0, open: false })) }); put('bar-days.json', '[]')
git(desk, 'add', '-A'); git(desk, 'commit', '-qm', '上线'); git(desk, 'push', '-q', 'origin', 'main')

// ---------- 假后端、假 GitHub、假官网 ----------
const real = new Map(), issues = []; let mode = 'up', meanwhile = null, pages = 'auto', shown = '', asked = 0, builds = 0
const server = http.createServer(async (req, res) => {
  const parts = []; for await (const c of req) parts.push(c)
  const send = (x, code = 200) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(typeof x === 'string' ? x : JSON.stringify(x)) }
  if (req.url === '/api/v1/now') {
    asked++; if (meanwhile) { meanwhile(); meanwhile = null }
    if (mode === 'down') return send({ error: 'busy' }, 503)
    if (mode === 'junk') return send('<html>找不到</html>')
    if (mode === 'odd') return send({ today: dayOf(time), days: [{ day: dayOf(time - DAY), points: '9999999', players: 1, minutes: 1 }] })
    const today = dayOf(time), from = dayOf(time - 30 * DAY)
    return send({ today, days: [...real].filter(([day]) => day >= from && day <= today).map(([day, points]) => ({ day, points: day === today ? Math.floor(points * (time % DAY) / DAY) : points, players: Math.ceil(points / 900), minutes: Math.ceil(points / 30) })) })
  }
  if (req.url.startsWith('/gh/repos/me/site/issues')) {
    if (req.headers.authorization !== 'Bearer t0k3n') return send({}, 401)
    if (req.method === 'GET') return send(issues.slice().reverse().slice(0, 100))
    issues.push(JSON.parse(Buffer.concat(parts))); return send({}, 201)
  }
  if (req.url === '/gh/repos/me/site/pages/builds') { builds++; if (pages !== 'stuck') shown = git(bare, 'show', 'main:bar.json'); return send({}, 201) }
  if (req.url === '/bar.json') return send(pages === 'auto' ? git(bare, 'show', 'main:bar.json') : shown)
  send({}, 404)
}).listen(0, '127.0.0.1')
await new Promise(r => server.once('listening', r))
const base = `http://127.0.0.1:${server.address().port}`

// ---------- 照 bar.yml 里写的那几步跑一回 ----------
const yml = fs.readFileSync('.github/workflows/bar.yml', 'utf8'), clone = yml.match(/run: \|\n((?: {10}.*\n)+)/)[1].replace(/https:\/\/x-access-token.*?\.git/, 'file://' + bare), main = yml.match(/run: (node .*)/)[1]
let turn = 0
async function run(at = time) {
  time = at; const dir = path.join(tmp, 'run' + ++turn); fs.mkdirSync(dir)
  const p = spawn('bash', ['-e', '-c', clone + '\n' + main], { cwd: dir, env: { ...process.env, GIT_CONFIG_GLOBAL: '/dev/null', GIT_ALLOW_PROTOCOL: 'file', GITHUB_TOKEN: 't0k3n', GITHUB_REPOSITORY: 'me/site', GITHUB_API_URL: base + '/gh', BAR_SITE: base + '/', BAR_NOW: String(time), BAR_PACE: '4000' } })
  let out = ''; for (const s of [p.stdout, p.stderr]) s.on('data', b => { out += b })
  const code = await new Promise(r => p.on('close', r))
  return { code, out }
}
const seen = new Set(), fresh = () => { const out = issues.filter(i => !seen.has(i.title)); out.forEach(i => seen.add(i.title)); return out }
/** 过一天：半夜五分（不该结账）、二十五分、下午各跑一回 */
async function day(points) {
  const d = Date.parse(dayOf(time)) + DAY; real.set(dayOf(d), points)
  const rs = [await run(d + 5 * 60_000), await run(d + 25 * 60_000), await run(d + 14.4 * HOUR)]
  const bad = rs.find(r => r.code); if (bad) ok(false, `${dayOf(d)} 跑坏了：${bad.out}`)
  return rs
}

console.log('== 每天抄数自测 ==')
{
  const before = log().length, r = await run()
  ok(r.code === 0 && log().length === before && asked === 0 && !issues.length, '还没接后端：什么都不做，一回也不问')
}
// ---------- 头七天 ----------
let book = [], due = 0                                    // 另算的一本账
push('接上后端', () => { const b = read('bar.json'); b.api = base + '/api'; b.asof = '2027-01-10'; put('bar.json', b) })
time = Date.UTC(2027, 0, 10, 20); await run()
{
  const start = log().length
  for (const n of [0, 0, 1200, 3400, 900, 5100, 2600, 4000, 3100]) { await day(n); book.push(n) }
  const b = read('bar.json'), days = read('bar-days.json')
  ok(b.asof === '2027-01-18' && b.total === 1200 + 3400 + 900 + 5100 + 2600 + 4000 && b.left === 0 && days.length === 8, `过完八天，一共 ${b.total}，数到 ${b.asof}，今天的先不算`)
  ok(log().length - start === 8, `一天只记一回账（${log().length - start} 笔）：“${log()[0]}”`)
  ok(!issues.length, '头一回有数到昨天才六天，还不提醒')
  await day(2000); book.push(2000); const [one] = fresh()
  ok(issues.length === 1 && one.title.includes('收满 7 天') && one.body.includes('20,300') && one.body.includes('61,000'), `收满七天提醒一回，一共只一条：“${one?.title}”　${one?.body}`)
}
// ---------- 定第一站 ----------
{
  push('定第一站', () => put('.github/bar/todo.json', { do: 'announce' })); await run(); const b = read('bar.json')
  ok(b.tiers[0].at === 61000 && b.most === Math.ceil(61000 / 7) && b.tiers[0].since === dayOf(time) && b.total === 20300, `第一站 ${b.tiers[0].at}，一天最多推 ${b.most}：“${log()[0]}”`)
  ok(!git(bare, 'ls-tree', '-r', '--name-only', 'main').includes('todo.json'), '做完把交代的那张纸删掉')
  push('想往远了改', () => put('.github/bar/todo.json', { do: 'announce', at: 90000 })); await run()
  ok(read('bar.json').tiers[0].at === 61000 && fresh().some(i => i.body.includes('只许往近了改')), `公布以后往远了改不成：“${log()[0]}”`)
}
// ---------- 有人刷 ----------
{
  await day(50000); const [odd] = fresh(), live = read('bar.json').total
  ok(odd?.title.includes('比平时多得多'), `当天就提醒：“${odd?.title}”　${odd?.body}`)
  await day(1000); await day(1000); const b = read('bar.json'), d = read('bar-days.json').slice(-2)
  ok(d[0].moved === b.most && d[1].moved === b.most && b.total === live + 2 * b.most && b.left === 50000 + 1000 - 2 * b.most, `五万点一天只推 ${b.most}，剩下的挪到第二天接着推，手上还欠 ${b.left}`)
  ok(!fresh().length, '同一天不重复提醒')
  const was = JSON.stringify([b, read('bar-days.json')]), bad = d[0].day
  push('划掉', () => put('.github/bar/todo.json', { do: 'strike', day: bad })); await run(); const s = read('bar.json')
  ok(s.total === live + 1000 && s.left === 0 && read('bar-days.json').at(-2).struck, `划掉那天，总数从头重算成 ${s.total}：“${log()[0]}”`)
  push('算回来', () => put('.github/bar/todo.json', { do: 'unstrike', day: bad })); await run()
  ok(JSON.stringify([read('bar.json'), read('bar-days.json')]) === was, '算回来，跟划掉以前一字不差')
  push('再划掉', () => put('.github/bar/todo.json', { do: 'strike', day: bad })); await run()
}
// ---------- 后端停几天、回怪东西 ----------
{
  const before = read('bar.json'), n = log().length
  mode = 'down'; await day(2100); await day(0); mode = 'junk'; await day(700); mode = 'odd'; await day(1300); mode = 'up'
  const sick = fresh()
  ok(log().length === n && sick.length === 1 && sick[0].title.includes('没回音'), `停四天（没回音、回网页、回怪数）一笔不记，提醒一条：“${sick[0]?.title}”　${sick[0]?.body}`)
  time += DAY; real.set(dayOf(time), 1500); await run(); const b = read('bar.json')
  ok(b.total === before.total + 1000 + 2100 + 700 + 1300 && log().length === n + 1, `连上了一笔补齐：“${log()[0]}”`)
}
// ---------- 别的线程整份覆盖、正好同时推 ----------
{
  const was = [git(bare, 'show', 'main:bar.json'), git(bare, 'show', 'main:bar-days.json')]
  push('更新官网', () => { git(desk, 'rm', '-q', 'bar.json', 'bar-days.json'); put('index.html', '新官网') }); const r = await run(), notice = fresh()
  ok(r.code === 0 && git(bare, 'show', 'main:bar.json') === was[0] && git(bare, 'show', 'main:bar-days.json') === was[1] && notice.length === 1, `两个文件被删，找回来一字不差：“${log()[0]}”　“${notice[0]?.title}”${r.code ? r.out : ''}`)
  time = Date.parse(dayOf(time)) + DAY; real.set(dayOf(time), 800)
  meanwhile = () => push('正好同时推的', () => put('index.html', '再新的官网')); const m = await run(time + 25 * 60_000)
  ok(m.code === 0 && log()[1] === '正好同时推的' && log()[0].includes('全体') && git(bare, 'show', 'main:index.html') === '再新的官网', `撞上别人推，接在后头：“${log()[0]}”`)
}
// ---------- 官网没自己换 ----------
{
  shown = git(bare, 'show', 'main:bar.json'); pages = 'manual'; const b0 = builds; await day(900)
  ok(builds === b0 + 1 && !fresh().length, '推完官网没换，叫它重出一回就换上了')
  pages = 'stuck'; await day(1100); const [n] = fresh(); ok(n?.title.includes('没更新到官网上'), `怎么叫都不换就提醒：“${n?.title}”`)
  pages = 'auto'
}
// ---------- 推满、放出来 ----------
const tiles = await import('data:text/javascript;charset=utf-8,' + encodeURIComponent(fs.readFileSync('heard/tally.js', 'utf8')))
{
  let n = 0, wrong = 0
  while (!issues.some(i => i.title.includes('等你说放')) && n++ < 40) {
    await day(4000 + 100 * n)
    // 半夜前一秒官网自己加出来的数，要跟第二天抄进去的一样
    const b = read('bar.json'), d = dayOf(time), all = [...real].filter(([x]) => x <= d).map(([day, points]) => ({ day, points, players: 1, minutes: 1 })), web = tiles.tally(b, all, d).total
    await run(Date.parse(d) + DAY + 25 * 60_000); if (read('bar.json').total !== web) wrong++
    time = Date.parse(d) + DAY - 1
  }
  const [full] = fresh(), b = read('bar.json')
  ok(full?.title.includes('林子边') && !b.tiers[0].open && !wrong, `${n} 天推满：“${full?.title}”　${full?.body}`); ok(!wrong, `官网自己加出来的，天天跟第二天抄进去的一样（${wrong} 天不一样）`)
  await day(4000); ok(!fresh().length && !read('bar.json').tiers[0].open, '没点头就不放，也不再催')
  push('放', () => { put('heard/1.json', { here: 'heard/1-here.webp', img: 'heard/1.webp', zh: '林子里住着松鼠。', en: 'Squirrels live in the woods.', zhAlt: '黑影', enAlt: 'Shapes' }); put('heard/1.webp', 'x') })
  await run(); const o = read('bar.json')
  ok(o.tiers[0].open && o.tiers[0].show.img === 'heard/1.webp' && !o.tiers[1].open && o.most === b.most && tiles.where(o, o.total).at === 1 && tiles.where(o, o.total).part === null, `点了头就放出来，下一站先写“还在准备”：“${log()[0]}”`)
}
// ---------- 第二站：六周没满 ----------
{
  await day(3000); await day(3000); push('定第二站', () => put('.github/bar/todo.json', { do: 'announce', at: 900000 })); await run()
  let b = read('bar.json'); const from = b.tiers[0].at; ok(b.tiers[1].at === 900000 && b.most === Math.ceil((900000 - from) / 7), `第二站从第一站往后算，一天最多 ${b.most}`)
  for (let i = 0; i < 41; i++) await day(1000 + 7 * i)
  ok(!fresh().length, '满六周以前不催'); await day(1000); await day(1000); const [slow] = fresh()
  ok(slow?.title.includes('六周'), `满六周还没推满：“${slow?.title}”　${slow?.body}`)
  push('往近了改', () => put('.github/bar/todo.json', { do: 'announce', at: 150000 })); await run(); b = read('bar.json')
  ok(b.tiers[1].at === 150000 && b.tiers[1].since === dayOf(time) && b.most === Math.ceil((150000 - from) / 7), `往近了改成了：“${log()[0]}”`)
}
// ---------- 写错的、走到头、断太久 ----------
{
  push('写错了', () => put('.github/bar/todo.json', '{do: 放}')); const r = await run(); ok(r.code === 0 && log()[0].includes('没做成') && fresh().length === 1, `纸上写错了不会卡住：“${log()[0]}”`)
  push('全放出来', () => { const b = read('bar.json'); b.tiers.forEach((t, k) => Object.assign(t, { open: true, at: 1000 * (k + 1) })); put('bar.json', b) }); await day(5000); await day(5000)
  ok(tiles.where(read('bar.json'), read('bar.json').total).at === 5 && !fresh().length, '五站全开了照样天天记数')
  mode = 'down'; for (let i = 0; i < 40; i++) { time += DAY; real.set(dayOf(time), 10) } mode = 'up'; const q = await run(); ok(q.code === 0 && fresh().some(i => i.title.includes('断了太久')), '断了四十天，说清有几天抄不回来')
}
// ---------- 最后拿另算的账对一遍 ----------
{
  const days = read('bar-days.json'), b = read('bar.json'); let total = 0, left = 0, off = 0
  days.forEach((d, i) => { left += d.struck ? 0 : d.points; const m = d.most ? Math.min(d.most, left) : left; left -= m; total += m; if (m !== d.moved || left !== d.left || (i && Date.parse(d.day) - Date.parse(days[i - 1].day) !== DAY)) off++ })
  ok(!off && total === b.total && left === b.left, `${days.length} 天一天天加，跟总数 ${b.total} 对得上`)
}
console.log(fails ? `没过 ${fails} 条，翻 ${tmp}` : 'SELFTEST PASS'); process.exit(fails ? 1 : 0)
