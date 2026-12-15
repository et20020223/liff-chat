// Static showcase. All state belongs to this browser, including demo permissions.
const key = 'joleehi.liff-chat.v1'
const hour = 3600000
const villages = [
  { id: 'happy', name: '幸福里', district: '臺北市大安區', leader: 'chief' },
  { id: 'sun', name: '陽光里', district: '臺北市大安區', leader: 'chief2' },
]
const roster = [
  ['chief', '陳志明', 0],
  ['lin', '林小美', 1],
  ['wang', '王大偉', 2],
  ['chief2', '李淑華', 3],
  ['new', '蔡小安', 5],
]
const people = [
  ...roster,
  ...[
    '黃阿姨',
    '周伯伯',
    '許家豪',
    '張雅婷',
    '吳媽媽',
    '小安',
    '小楊',
    '江先生',
    '方小姐',
    '林爺爺',
    '劉大哥',
    '彤彤',
    '張建國',
    '小陳',
    '羅美玲',
    '林媽媽',
    '小何',
    '王小龍',
    '黃老師',
    '欣怡',
    '大寶',
    '王奶奶',
    '小張',
    '林大哥',
    '林阿公',
    '何小姐',
    '李小東',
    '趙先生',
    '丸子',
    '樂樂',
    '阿文',
    '小白',
    '小吳',
    '鍾先生',
    '楊姊',
  ].map((n, i) => ['d' + i, n, 3 + (i % 4)]),
]

const users = Object.fromEntries(people.map(([id, name, face]) => [id, { name, face }]))
const check = (ok, msg) => {
  if (!ok) throw Error(msg)
}
const secret = async (id, pin) =>
  Array.from(
    new Uint8Array(
      await crypto.subtle.digest('SHA-256', new TextEncoder().encode(id + '|' + pin.trim())),
    ),
  ).join('-')
async function init() {
  const now = Date.now(),
    db = { rooms: [], requests: {}, seq: 0 }
  function seed(id, title, icon, details, h, n, messages, access = 'public', opts = [], v = 'happy') {
    const kind = icon === 'berry' ? 'buy' : opts.length ? 'poll' : 'chat'
    const peopleHere = [
      villages.find((l) => l.id === v).leader,
      ...Object.keys(users).filter(
        (u) =>
          !u.startsWith('chief') && u !== 'new' && (access === 'public' || !['lin', 'wang'].includes(u)),
      ),
    ].slice(0, n)
    const entries = Object.fromEntries(
      peopleHere.map((u, i) => [
        u,
        {
          qty: kind === 'buy' && i >= 2 && i <= 23 ? (i <= 11 ? 2 : 1) : 0,
          vote: opts.length && i >= 2 ? (i % 3 === 0 ? 1 : 0) : null,
        },
      ]),
    )
    db.rooms.push({
      id,
      v,
      title,
      icon,
      details,
      kind,
      access,
      opts,
      entries,
      ends: h ? now + h * hour : null,
      created: now - 72 * hour,
      price: kind === 'buy' ? 350 : 0,
      goal: kind === 'buy' ? 50 : 0,
      invites: [],
      messages: messages.map(([i, body, m]) => ({
        id: ++db.seq,
        u: peopleHere[i],
        body,
        sent: now - m * 60000,
      })),
    })
  }
  seed(
    'berry',
    '大湖草莓團購',
    'berry',
    '每盒 600g，週六下午 2–5 點在里辦公處取貨。現場付款，請自備購物袋。',
    31.5,
    36,
    [
      [0, '這次直接跟大湖果農訂草莓，大家一起湊滿 50 盒吧！🍓', 34],
      [1, '請問可以幫家人一起訂嗎？', 26],
      [0, '可以喔！點上面的「我要跟團」就能選數量了 😊', 20],
      [2, '我訂了兩盒，謝謝里長！', 12],
      [3, '週六我也可以幫忙分裝喔～', 5],
    ],
  )
  seed(
    'park',
    '幸福公園改造提案',
    'tree',
    '公園預計增設一項設施，請投票選出最需要的項目。結果會送交區公所參考。',
    96,
    28,
    [
      [0, '歡迎大家提出看法，投票後也能改選。', 100],
      [1, '希望可以多一些有遮陽的座椅！', 32],
    ],
    'public',
    ['遮陽座椅', '兒童遊具', '健身器材'],
  )
  seed('life', '里民交流園地', 'house', '分享巷口大小事，請勿張貼他人個資。', 0, 37, [
    [0, '歡迎新鄰居加入！', 175],
    [2, '有人在市場附近撿到鑰匙嗎？', 70],
  ])
  seed(
    'watch',
    '守望相助巡守隊',
    'shield',
    '本週五晚間八點在里辦公處集合，請值班夥伴簽到。',
    0,
    12,
    [[0, '這週的巡守班表已經排好了', 188]],
    'invite',
  )
  seed('clean', '週末淨街行動', 'broom', '星期六上午九點，里辦公處門口集合。', 54, 16, [
    [0, '記得帶水壺和帽子！', 240],
    [2, '我會帶手套跟垃圾袋過去', 206],
  ])
  seed(
    'help',
    '志工小隊聯絡站',
    'heart',
    '關懷據點的志工夥伴交流區。',
    0,
    8,
    [[0, '謝謝大家今天的幫忙！', 350]],
    'pin',
  )
  seed(
    'past',
    '中秋晚會地點票選',
    'house',
    '一起選出晚會地點。',
    -24,
    28,
    [[0, '謝謝大家投票！', 1640]],
    'public',
    ['活動中心', '幸福公園'],
  )
  db.rooms.find((r) => r.id === 'past').summary = '晚會將在活動中心舉辦，詳細時間另行公告。'
  seed(
    'sunlife',
    '陽光里大小事',
    'house',
    '陽光里里民交流空間。',
    0,
    15,
    [[0, '歡迎各位鄰居，週日有二手市集喔！', 25]],
    'public',
    [],
    'sun',
  )
  db.rooms.find((r) => r.id === 'help').secret = await secret('help', '168888')
  return db
}
function save(db) {
  try {
    localStorage.setItem(key, JSON.stringify(db))
  } catch {
    throw Error('無法儲存，請檢查瀏覽器的網站儲存空間。')
  }
}
export function demoAPI(path, u, b) {
  if (path === 'config') return { demo: true, roster }
  const fn = () => execute(path, u, b)
  return navigator.locks ? navigator.locks.request(key, fn) : fn()
}
async function execute(path, u, b) {
  if (path === 'reset') {
    localStorage.removeItem(key)
    return
  }
  let db = JSON.parse(localStorage.getItem(key) || 'null')
  if (!db) {
    db = await init()
    save(db)
  }
  const now = Date.now(),
    loc = villages.find((x) => x.id === b.v) || villages[0],
    v = loc.id
  const chief = loc.leader === u,
    status = u === 'new' ? db.requests[v] : 'ok'
  const admin = () => check(chief, '限本里里長操作')
  const me = { ...users[u], chief, status }
  const room = db.rooms.find((a) => a.v === v && a.id === b.r)
  const can = (a) => chief || a.access === 'public' || !!a.entries[u]
  const closed = (a) => !!a.ends && a.ends <= now
  const hasInvitation = (a) =>
    a.v === v &&
    a.access !== 'public' &&
    !closed(a) &&
    a.invites.some((t) => t.token === b.token?.trim() && t.expires > now)
  function info(a, full = false) {
    const {
      id,
      title,
      icon,
      access,
      kind,
      ends,
      created,
      details,
      price,
      goal,
      summary,
      entries,
      messages,
    } = a
    const data = { id, title, icon, access, kind, ends, created, closed: closed(a), allowed: can(a) }
    if (!can(a)) {
      if (closed(a)) return null
      const pending = !!a.requests?.[u]
      return pending || (a.id === b.r && hasInvitation(a)) ? { ...data, pending } : null
    }
    const members = Object.values(entries)
    Object.assign(data, {
      price,
      goal,
      people: members.length,
      total: members.reduce((n, e) => n + e.qty, 0),
      qty: entries[u]?.qty || 0,
      last: messages.at(-1),
    })
    if (full) {
      data.details = details
      data.summary = summary
      data.vote = entries[u]?.vote
      data.options = a.opts.map((name, i) => ({
        name,
        count: members.filter((e) => e.vote === i).length,
      }))
      data.messages = messages
        .slice(-b.limit)
        .map((x) => ({ ...x, ...users[x.u], mine: x.u === u, chief: x.u === loc.leader }))
      if (chief && kind === 'buy')
        data.orders = Object.entries(entries)
          .filter(([, e]) => e.qty > 0)
          .map(([user, e]) => ({ name: users[user].name, qty: e.qty }))
    }
    return data
  }
  if (path === 'state') {
    const rooms =
      status === 'ok'
        ? db.rooms
            .filter((a) => a.v === v)
            .map((a) => info(a))
            .filter(Boolean)
            .sort((a, b) => (b.last?.sent || b.created) - (a.last?.sent || a.created))
        : []
    return {
      now,
      me,
      v,
      villages,
      rooms,
      roomRequests: chief
        ? db.rooms
            .filter((a) => a.v === v && !closed(a))
            .flatMap((a) =>
              Object.entries(a.requests || {}).map(([user, id]) => ({
                id,
                u: user,
                title: a.title,
                name: users[user].name,
              })),
            )
        : [],
      pending: chief && db.requests[v] === 'pending' ? [{ u: 'new', name: users.new.name }] : [],
      room: room && status === 'ok' ? info(room, true) : null,
    }
  }
  if (path === 'apply') {
    if (!status) {
      db.requests[v] = 'pending'
      save(db)
    }
    return {}
  }
  check(status === 'ok', '請先申請加入本里')
  if (path === 'resolveInvite') {
    const target = db.rooms.find(hasInvitation)
    check(target, '邀請碼無效、已使用或已逾期，請確認里別')
    return { id: target.id }
  }
  if (path === 'reviewRoom') {
    admin()
    check(typeof b.accept === 'boolean', '請選擇審核結果')
    const target = db.rooms.find(
      (a) => a.v === v && !closed(a) && Object.values(a.requests || {}).includes(b.request),
    )
    check(target, '申請不存在、已處理或聊天室已封存')
    const user = Object.keys(target.requests).find((k) => target.requests[k] === b.request)
    delete target.requests[user]
    if (b.accept) target.entries[user] = { qty: 0 }
    save(db)
    return {}
  }
  if (path === 'review') {
    admin()
    db.requests[v] = b.accept ? 'ok' : 'denied'
    save(db)
    return {}
  }
  if (path === 'create') {
    admin()
    const { access, kind, ends, details, goal, price } = b,
      title = b.title.trim(),
      opts = b.opts || [],
      id = crypto.randomUUID()
    check(title.length, '請填寫聊天室名稱')
    check(ends === null || ends > now, '截止時間必須在未來')
    if (kind === 'poll')
      check(
        opts.length >= 2 &&
          opts.length <= 6 &&
          new Set(opts).size === opts.length &&
          opts.every((x) => x.length <= 35),
        '請填寫 2 至 6 個不同的選項，每項限 35 字',
      )
    if (access === 'pin') check(b.pin.trim().length >= 6, '密碼至少 6 碼')
    db.rooms.unshift({
      id,
      v,
      title,
      details,
      access,
      kind,
      ends,
      goal,
      price,
      opts,
      icon: kind === 'buy' ? 'bag' : kind === 'poll' ? 'vote' : 'house',
      secret: access === 'pin' ? await secret(id, b.pin) : '',
      entries: { [u]: { qty: 0 } },
      created: now,
      invites: [],
      messages: [],
    })
    save(db)
    return { id }
  }
  check(room, '這間房間僅存在建立它的瀏覽器')
  check(!closed(room), '聊天室已封存，無法再更動')
  if (path === 'archive') {
    admin()
    room.summary = b.summary
    room.ends = now
    save(db)
    return {}
  }
  if (path === 'invite') {
    admin()
    check(room.access !== 'public', '此房間不需要邀請碼')
    const token = crypto.randomUUID(),
      expires = Math.min(room.ends || Infinity, now + 24 * hour)
    room.invites = room.invites.filter((t) => t.expires > now)
    room.invites.push({ token, expires })
    save(db)
    return { token, expires }
  }
  if (!can(room)) {
    check(path === 'join', '請先加入聊天室')
    check(!room.requests?.[u], '已送出申請，請等待審核')
    check(hasInvitation(room), '邀請碼無效、已使用或已逾期')
    if (room.access === 'pin') check((await secret(room.id, b.pin)) === room.secret, '密碼不正確')
    const index = room.invites.findIndex((t) => t.token === b.token.trim() && t.expires > Date.now())
    check(index >= 0, '邀請碼已失效')
    room.invites.splice(index, 1)
    room.requests ??= {}
    room.requests[u] = crypto.randomUUID()
    save(db)
    return { pending: true }
  }
  const entry = (room.entries[u] ??= { qty: 0 })
  if (path === 'send') room.messages.push({ id: ++db.seq, u, body: b.body.trim(), sent: now })
  if (path === 'order') {
    check(room.kind === 'buy' && Number.isInteger(b.qty) && b.qty >= 0 && b.qty <= 99, '數量限 0 至 99')
    if (entry.qty !== b.qty) {
      const unit = room.icon === 'berry' ? '盒' : '份'
      const action =
        b.qty === 0
          ? '已取消跟團'
          : entry.qty
            ? `將跟團數量改為 ${b.qty} ${unit}`
            : `已跟團 ${b.qty} ${unit}`
      const message = `${users[u].name} ${action}`
      entry.qty = b.qty
      room.messages.push({ id: ++db.seq, u, event: 'order', body: message, sent: now })
    }
  }
  if (path === 'vote') entry.vote = b.vote
  save(db)
  return {}
}
