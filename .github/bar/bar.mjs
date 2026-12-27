// “松鼠听见了”那条路的正式总数：GitHub 每小时跑一回（.github/workflows/bar.yml）。
// 问记数后端每天多少，过完的天按一天的封顶算进总数，写进 bar.json（官网和游戏都读它）和 bar-days.json（一天一行，搬家、划掉哪天都靠它）。
// 推满了、哪天的数不对劲、后端没回音，就在这个仓库里开一条 Issue，GitHub 会发邮件。
// 要定门槛、划掉哪天：往 main 推一个 .github/bar/todo.json，做完自己删掉。写法看 读我.md。
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'

const { env } = process, DAY = 86_400_000
const REPO = env.GITHUB_REPOSITORY, GH = env.GITHUB_API_URL || 'https://api.github.com', SITE = env.BAR_SITE || 'https://ratfolk.app/'
const PACE = Number(env.BAR_PACE || 1), clock = () => Number(env.BAR_NOW) || Date.now()          // 自测里拨快用的
const dayOf = ms => new Date(ms).toISOString().slice(0, 10), gap = (a, b) => (Date.parse(b) - Date.parse(a)) / DAY
const said = day => { const [, m, d] = day.split('-'); return `${+m} 月 ${+d} 日` }, num = n => n.toLocaleString('en-US')
const nap = ms => new Promise(r => setTimeout(r, ms / PACE))
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
// 算法跟官网页面用同一份，免得两边算出两个数
const { tally, sane } = await import('data:text/javascript;charset=utf-8,' + encodeURIComponent(fs.readFileSync('heard/tally.js', 'utf8')))

const TODO = '.github/bar/todo.json', notes = [], done = []

/** 读文件。被别的提交删掉了，就从历史里找回来。 */
function load(name) {
  if (!fs.existsSync(name)) {
    const last = git('log', '--diff-filter=AM', '-1', '--format=%H', '--', name)
    if (!last) throw new Error(`${name} 没有，历史里也找不到`)
    fs.writeFileSync(name, git('show', `${last}:${name}`) + '\n'); done.push(`找回来了 ${name}`)
    notes.push(['记数的文件被删过，已经找回来了', '多半是更新官网的时候整份覆盖掉的。数没丢，不用做什么。更新官网时别删 bar.json、bar-days.json 和 .github/。'])
  }
  return JSON.parse(fs.readFileSync(name, 'utf8'))
}

// ---------- GitHub ----------
async function gh(path, method = 'GET', body) {
  const r = await fetch(`${GH}/repos/${REPO}/${path}`, { method, headers: { authorization: `Bearer ${env.GITHUB_TOKEN}`, accept: 'application/vnd.github+json', 'user-agent': 'ratfolk-bar' }, body: body && JSON.stringify(body) })
  if (!r.ok) throw new Error(`GitHub ${method} ${path} 回了 ${r.status}`)
  return r.json()
}
/** 提醒。同一个标题只开一条。 */
async function tell(title, text) {
  const head = '松鼠：' + title, old = await gh('issues?state=all&per_page=100')
  if (old.some(i => i.title === head)) return
  const owner = REPO.split('/')[0]
  await gh('issues', 'POST', { title: head, body: `@${owner} ${text}`, assignees: [owner] }); console.log('提醒：' + title)
}

/** 问后端。连着四回问不到回 null。 */
async function ask(api) {
  for (let i = 0; i < 4; i++) {
    await nap(20_000 * i)
    try {
      const r = await fetch(api + '/v1/now', { signal: AbortSignal.timeout(20_000) }), x = r.ok ? await r.json() : null
      if (sane(x)) return x
      console.log(`后端回了 ${r.status}，回的东西不像样`)
    } catch (e) { console.log('后端问不到：' + e.message) }
  }
  return null
}

// ---------- 定门槛、划掉哪天 ----------
const nice = n => { const k = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 1); return Math.ceil(n / k) * k }     // 留两位有效数字，往上取
/** 正要去第几站，从哪儿起步 */
const leg = bar => { const k = bar.tiers.findIndex(t => !t.open); return { k, tier: bar.tiers[k], from: k > 0 ? bar.tiers[k - 1].at : 0 } }
/** 算数的日子：从头一回有数那天起，去掉划掉的 */
const good = book => { const all = book.filter(d => !d.struck), i = all.findIndex(d => d.points > 0); return i < 0 ? [] : all.slice(i) }
const week = book => good(book).slice(-7).reduce((a, d) => a + d.points, 0)

function work(todo, bar, book) {
  if (todo.do === 'announce') {
    const { tier, from } = leg(bar)
    if (!tier) throw new Error('五站都放出来了')
    if (!todo.at && good(book).length < 7) throw new Error('还没收满 7 天')
    const at = todo.at ?? from + nice(3 * week(book))
    if (!Number.isSafeInteger(at) || at <= from) throw new Error('这个数不对：' + at)
    if (tier.at > 0 && at >= tier.at) throw new Error(`公布以后只许往近了改，现在是 ${num(tier.at)}`)
    Object.assign(tier, { at, since: dayOf(clock()) }); bar.most = Math.ceil((at - from) / 7)
    return `${tier.zh}定在 ${num(at)} 点，一天最多推 ${num(bar.most)}`
  }
  if (todo.do === 'strike' || todo.do === 'unstrike') {
    const one = book.find(d => d.day === todo.day)
    if (!one) throw new Error('没有这一天：' + todo.day)
    if (todo.do === 'strike') one.struck = true; else delete one.struck
    Object.assign(bar, { total: 0, left: 0, asof: dayOf(Date.parse(book[0].day) - DAY) })
    for (const d of book) {                              // 从头再推一遍，每天用它当天的封顶
      const t = tally({ ...bar, most: d.most }, d.struck ? [] : [d], d.day)
      Object.assign(d, { moved: t.steps[0].moved, left: t.left }); Object.assign(bar, { total: t.total, left: t.left, asof: t.asof })
    }
    return `${todo.do === 'strike' ? '划掉了' : '算回来了'} ${said(one.day)}：一共 ${num(bar.total)} 点`
  }
  throw new Error('不认得：' + JSON.stringify(todo))
}

// ---------- 每小时一回 ----------
const bar = load('bar.json'), book = load('bar-days.json'), today = dayOf(clock())
if (fs.existsSync(TODO)) {
  try { done.push(work(JSON.parse(fs.readFileSync(TODO, 'utf8')), bar, book)) } catch (e) { done.push('没做成：' + e.message); notes.push([`${said(today)}交代的事没做成`, e.message]) }
  fs.rmSync(TODO)
}
const now = bar.api ? await ask(bar.api) : null
if (now) console.log(`后端说今天是 ${now.today}，回了 ${now.days.length} 天的数`)
if (now) {
  // 过完一刻钟的天才结：半夜那几分钟里还可能有正在路上的包
  const safe = dayOf(clock() - DAY - 15 * 60_000), eve = dayOf(Date.parse(now.today) - DAY), last = safe < eve ? safe : eve
  const usual = good(book).slice(-14).map(d => d.points).sort((a, b) => a - b), mid = usual[usual.length >> 1]
  for (const d of now.days) if (usual.length >= 5 && gap(d.day, now.today) < 4 && d.points > Math.max(20_000, 5 * mid) && !book.some(b => b.day === d.day && b.struck))
    notes.push([`${said(d.day)}报上来的数比平时多得多`, `那天 ${num(d.points)} 点，${num(d.players)} 个玩家；平时一天 ${num(mid)} 点。可能是玩的人真多了，也可能是有人刷。不急，一天最多推一站路的七分之一。查清是刷的，到项目里说一声“划掉 ${said(d.day)}”。`])
  if (gap(bar.asof, last) > 30) notes.push([`${said(bar.asof)}以后断了太久，有几天的数抄不回来了`, '后端只回最近 31 天的，再早的要去它的数据库里看。'])
  if (last > bar.asof) {
    const t = tally(bar, now.days, last), d = t.steps.at(-1)
    book.push(...t.steps.map(({ day, points, players, minutes, most, moved, left }) => ({ day, points, players, minutes, most, moved, left })))
    Object.assign(bar, { total: t.total, left: t.left, asof: t.asof }); done.push(`${said(d.day)}：全体 ${num(d.points)} 点，一共 ${num(bar.total)} 点`)
  }
  const { k, tier } = leg(bar), total = Math.max(bar.total, tally(bar, now.days, now.today).total), wk = week(book)
  if (tier?.at > 0 && total >= tier.at) {
    const show = `heard/${k + 1}.json`                   // 这一站的东西推上来了，就是点过头了
    if (fs.existsSync(show)) { Object.assign(tier, { open: true, show: JSON.parse(fs.readFileSync(show, 'utf8')) }); done.push(`放出来了：${tier.zh}`) }
    else notes.push([`惨叫传到“${tier.zh}”了，等你说放`, `全体玩家一共 ${num(total)} 点，到了 ${num(tier.at)}。官网现在写的是“马上放出来”。到项目里说一声“放”，这一站就从黑影变成图。`])
  } else if (tier?.at > 0 && gap(tier.since, today) >= 42 && nice(total + wk) < tier.at)
    notes.push([`从 ${said(tier.since)}起六周了，“${tier.zh}”还没推满`, `现在 ${num(total)} 点，要 ${num(tier.at)}。说好六周没满就往近了改。改成 ${num(nice(total + wk))}，照这几天的快慢再过一周就到。到项目里说一声“改”，或者给个别的数。`])
  else if (k === 0 && !(tier.at > 0) && good(book).length >= 7 && wk > 0)
    notes.push(['收满 7 天的数了，可以定第一站有多远', `这 7 天全体 ${num(wk)} 点。照说好的三倍，第一站定在 ${num(nice(3 * wk))} 点。到项目里说一声“定”，或者给个别的数。公布以后只能往近了改。`])
} else if (bar.api && gap(bar.asof, today) > 2) {
  notes.push([`记数的机器从 ${said(dayOf(Date.parse(bar.asof) + DAY))}起没回音`, `官网写的还是 ${said(bar.asof)}的数。游戏那头先攒着，最多攒 7 天，连上了自己补。去 Altare 看看它是不是停了。`])
}

if (done.length) {
  fs.writeFileSync('bar.json', JSON.stringify(bar, null, 1) + '\n')
  fs.writeFileSync('bar-days.json', '[\n' + book.map(d => JSON.stringify(d)).join(',\n') + '\n]\n')
  git('add', '-A', 'bar.json', 'bar-days.json', '.github'); git('commit', '-qm', done.join('；')); console.log(done.join('\n'))
  for (let i = 0; ; i++) {                               // 别的线程可能正好也在推官网，撞上了就接在它后头再推
    try { git('push', '-q', 'origin', 'HEAD:main'); break } catch (e) { if (i === 3) throw e; git('pull', '-q', '--rebase', 'origin', 'main') }
  }
}
for (const n of notes) await tell(...n)                  // 放在推完以后：提醒发不出去，数也已经记下了

// ---------- 看看真官网换了没有 ----------
if (done.length) {
  const same = async () => { try { return JSON.stringify(await (await fetch(SITE + 'bar.json', { signal: AbortSignal.timeout(20_000) })).json()) === JSON.stringify(bar) } catch { return false } }
  const wait = async minutes => { for (let i = 0; i < minutes * 3; i++) { if (await same()) return true; await nap(20_000) } return false }
  if (!await wait(4)) {                                  // GitHub 有时候不给自动推送的提交重出网页，叫它出一回
    console.log('官网还是旧的，叫 GitHub 重出一回'); await gh('pages/builds', 'POST').catch(e => console.log(e.message))
    if (!await wait(12)) await tell(`${said(bar.asof)}的数没更新到官网上`, '数已经记进仓库了，只是网页没换。下回官网有更新会一起带上。')
  }
  console.log('官网：' + (await same() ? '换上了' : '还是旧的'))
}
