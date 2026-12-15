import { demoAPI } from './demo.js?v=3'
import { I, badge, avatar, scenery } from './art.js'
const $ = (s) => document.querySelector(s),
  esc = (x) =>
    String(x ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    )
const side = $('#side'),
  chat = $('#chat'),
  modal = $('#modal'),
  topbar = $('#top')
const narrow = matchMedia('(max-width: 760px)')
const viewKey = 'joleehi.chat.display'
let preferred = sessionStorage.getItem(viewKey)
function isPhone() {
  return preferred ? preferred === 'phone' : narrow.matches
}
function fitLayout() {
  const phone = isPhone()
  const list = $('.messages')
  const atEnd = list && list.scrollHeight - list.clientHeight - list.scrollTop < 64
  document.body.dataset.mode = phone ? 'phone' : 'desktop'
  for (const b of document.querySelectorAll('[data-layout]')) {
    b.setAttribute('aria-pressed', String(b.dataset.layout === document.body.dataset.mode))
  }
  // Keep the switch full size even when previewing two columns on a small screen.
  const scale = phone ? 1 : Math.min(1, $('#viewport').clientWidth / 820)
  $('#layout').style.setProperty('--fit', String(scale))
  if (atEnd) list.scrollTop = list.scrollHeight
}
document.querySelector('.switch').addEventListener('click', (e) => {
  const button = e.target.closest('[data-layout]')
  if (!button) return
  preferred = button.dataset.layout
  sessionStorage.setItem(viewKey, preferred)
  fitLayout()
  if (!isPhone() && state && !r && !closed && !searching && state.rooms.some((a) => !a.closed)) {
    go(state.rooms.find((a) => !a.closed).id, false).catch(fail)
  }
})
window.addEventListener('resize', fitLayout)
fitLayout()
let config,
  auth = '',
  v = '',
  r = '',
  invite = '',
  state,
  closed = false,
  query = '',
  searching = false,
  limit = 60,
  clockOffset = 0,
  previous = '',
  tick = 0,
  timer,
  offline = false,
  qty = 1
const drafts = new Map(),
  types = { buy: '團購', poll: '投票', chat: '討論' },
  accesses = { public: '全里公開', pin: '私密 · 邀請與密碼', invite: '私密 · 僅限邀請' }
const now = () => Date.now() + clockOffset
const format = (ms, opt) =>
  new Date(ms).toLocaleString('zh-TW', { timeZone: 'Asia/Taipei', hourCycle: 'h23', ...opt })
const hm = (t) => format(t, { hour: '2-digit', minute: '2-digit' }),
  day = (t) => format(t, { month: 'numeric', day: 'numeric' }),
  stamp = (t) => day(t) + ' ' + hm(t)
const when = (t) => (day(t) === day(now()) ? hm(t) : day(t))
function left(t) {
  if (!t) return '不限時間'
  let m = Math.ceil((t - now()) / 60000)
  if (m <= 0) return '已截止'
  return (
    '剩 ' +
    (m >= 1440
      ? Math.floor(m / 1440) + ' 天 ' + Math.floor((m % 1440) / 60) + ' 小時'
      : m >= 60
        ? Math.floor(m / 60) + ' 小時 ' + (m % 60) + ' 分'
        : m + ' 分鐘')
  )
}
const button = (a, content, cl = '', data = '') =>
  `<button type="button" class="${cl}" data-a="${a}" data-x="${esc(data)}">${content}</button>`
const icon = (a, i, label, cl = '') =>
  `<button type="button" title="${label}" aria-label="${label}" class="icon ${cl}" data-a="${a}">${I(i, 22)}</button>`
const field = (label, content) => `<label class="field"><span>${label}</span>${content}</label>`
const submit = (t) => `<button class="primary wide" type="submit">${t}</button>`
const tag = (k) => `<span class="tag ${k}">${types[k]}</span>`
function toast(t) {
  clearTimeout(timer)
  $('#toast').textContent = t
  $('#toast').classList.add('show')
  timer = setTimeout(() => $('#toast').classList.remove('show'), 3000)
}
async function api(path, b = {}) {
  return demoAPI(path, auth, { v, r, ...b })
}
function route(push = false) {
  const u = new URL(location.href)
  u.search = ''
  u.hash = ''
  if (v) u.searchParams.set('v', v)
  if (r) u.searchParams.set('r', r)
  if (r && invite) u.searchParams.set('invite', invite)
  history[push ? 'pushState' : 'replaceState']({ v, r }, '', u)
}
function go(id, push = true, token = '') {
  modal.close()
  r = id
  limit = 60
  invite = token
  previous = ''
  route(push)
  return refresh()
}
function village(id, room = '') {
  modal.close()
  v = id
  r = room
  limit = 60
  query = ''
  closed = false
  searching = false
  invite = ''
  state = null
  previous = ''
  side.innerHTML = chat.innerHTML = ''
  route(true)
  return refresh(true)
}
async function refresh(initial = false) {
  if (!$('#lineEntry').hidden) return
  const n = ++tick
  let next = await api('state', { limit, token: invite })
  if (n !== tick) return
  clockOffset = next.now - Date.now()
  v = next.v
  if (r && !next.room && next.me.status === 'ok') {
    toast(
      state?.room?.id === r && state.room.pending
        ? '申請未通過或聊天室已封存'
        : invite
          ? '邀請已失效，請向里長索取新連結'
          : '聊天室不存在或尚未取得邀請',
    )
    r = ''
    invite = ''
    route()
  }
  if (initial && !r && !isPhone() && next.rooms.some((x) => !x.closed)) {
    r = next.rooms.find((x) => !x.closed).id
    return refresh()
  }
  if (next.room) closed = next.room.closed
  if (invite && (next.room?.allowed || next.room?.pending)) {
    invite = ''
    route()
  }
  const key = JSON.stringify({ ...next, now: Math.floor(next.now / 60000) })
  if (offline) {
    offline = false
    toast('連線已恢復')
  }
  if (key === previous && state) return
  const old = state
  state = next
  previous = key
  const pass = state.me.status === 'ok'
  document.body.classList.toggle('inside', !!r && pass)
  document.body.classList.toggle('pending', !pass)
  drawTop()
  drawSide()
  drawChat(old)
}
function drawTop() {
  const m = state.me,
    loc = state.villages.find((x) => x.id === v)
  topbar.innerHTML = `<div class="wrap"><button class="brand" data-a="home"><img src="./brand.png" alt="揪里嗨"></button><span class="divider"></span>
 ${button('villages', I('pin', 18) + esc(loc.name) + I('down', 15), 'location')}
 <div class="spacer"></div>
 ${button('shareVillage', I('link', 19) + '分享里連結', 'toplink')}
 ${button('profile', avatar(m.face, m.name) + '<span class="username">' + esc(m.name) + '</span>' + (m.chief ? '<b class="chief">里長</b>' : '') + I('down', 15) + (state.pending?.length || state.roomRequests?.length ? '<i class="dot"></i>' : ''), 'profile')}
 </div>`
}
function drawSide() {
  let pos = $('.rooms')?.scrollTop || 0,
    focus = document.activeElement?.id === 'filter',
    p = focus ? $('#filter').selectionStart : null
  const m = state.me
  side.innerHTML = `<div class="sidehead"><h1>里長聊天室</h1><div class="spacer"></div>${icon('search', 'search', '搜尋聊天室')}${m.chief ? button('create', I('plus', 18) + '開聊天室', 'primary small') : ''}</div>
 ${searching ? `<div class="search"><input type="search" id="filter" placeholder="搜尋聊天室名稱" value="${esc(query)}">${icon('search', 'close', '結束搜尋')}</div>` : ''}
 <nav>${[false, true].map((k) => button(k ? 'past' : 'current', (k ? '已封存' : '進行中') + '<span>' + state.rooms.filter((x) => x.closed === k).length + '</span>', k === closed ? 'active' : '')).join('')}</nav>
 <div class="rooms"></div>
 <footer>${m.chief ? button('members', I('people', 19) + '入里申請' + (state.pending?.length ? ' (' + state.pending.length + ')' : '')) + button('roomReviews', I('lock', 18) + '入房審核' + (state.roomRequests?.length ? ' (' + state.roomRequests.length + ')' : '')) : button('redeem', I('lock', 17) + '輸入邀請碼') + button('shareVillage', I('link', 18) + '分享里連結')}</footer>`
  drawList()
  $('.rooms').scrollTop = pos
  if (focus) {
    $('#filter').focus()
    $('#filter').setSelectionRange(p, p)
  }
}
function drawList() {
  const list = state.rooms.filter(
    (a) => a.closed === closed && a.title.toLowerCase().includes(query.toLowerCase()),
  )
  $('.rooms').innerHTML =
    list
      .map((a) => {
        const t = a.last?.sent || a.created
        return button(
          'room',
          badge(a.icon) +
            `<div class="roomcopy"><div class="row"><strong>${esc(a.title)}</strong>${a.access !== 'public' ? I('lock', 15) : ''}<time>${when(t)}</time></div>
 <div class="preview">${!a.allowed ? (a.pending ? '已申請 · 等待里長審核' : '已受邀 · 點此申請加入') : esc(a.last?.body || '來聊聊吧！')}</div>
 <div class="meta">${tag(a.kind)}${a.allowed ? I('people', 14) + a.people : ''}${a.ends ? '<span class="end">' + I('clock', 13) + (a.closed ? day(a.ends) + ' 封存' : left(a.ends)) + '</span>' : ''}</div></div>`,
          'room ' + (r === a.id ? 'selected' : ''),
          a.id,
        )
      })
      .join('') ||
    '<div class="empty">' +
      (query ? '找不到符合的聊天室' : closed ? '還沒有封存紀錄' : '目前沒有進行中的聊天室') +
      '</div>'
}
const empty = (title, desc, action = '') =>
  `<div class="empty"><img src="./logo.svg" alt=""><h2>${esc(title)}</h2><p>${esc(desc)}</p>${action}</div>`
function drawChat(old) {
  const a = state.room,
    m = state.me,
    loc = state.villages.find((x) => x.id === v)
  if (m.status !== 'ok') {
    const status =
      m.status === 'pending'
        ? '里長審核中，核准後會自動進入。'
        : m.status === 'denied'
          ? '申請未通過，請聯絡里辦公處。'
          : '請先申請加入，里長核准後即可查看本里聊天室。'
    chat.innerHTML = empty(
      loc.district + loc.name,
      status,
      !m.status ? button('apply', '申請加入', 'primary') : '',
    )
    return
  }
  if (!a) {
    chat.innerHTML = empty('選擇聊天室', '從左側選擇一間聊天室，查看討論與活動。')
    return
  }
  const same = old?.room?.id === a.id && $('.messages')
  const msg = $('.messages'),
    nearBottom = !same || msg.scrollHeight - msg.scrollTop - msg.clientHeight < 80
  const pos = msg?.scrollTop || 0,
    height = msg?.scrollHeight || 0,
    el = $('#message'),
    focus = el && document.activeElement === el
  const head = `<div class="roomhead">${icon('back', 'back', '返回聊天室列表', 'mobile')}<div class="roomtitle"><div class="row"><h2>${esc(a.title)}</h2>${a.access !== 'public' ? I('lock', 16) : ''}</div><div class="sub">${a.allowed ? I('people', 15) + a.people + ' 人<span>·</span>' : ''}${accesses[a.access]}${a.closed ? ' · 已封存' : ''}</div></div>
 ${a.allowed && !a.closed && (a.access === 'public' || m.chief) ? button('share', I('adduser', 19) + '邀請', 'invite') : ''}
 ${a.allowed ? icon('more', 'more', '聊天室選單') : ''}</div>`
  if (!a.allowed) {
    if (a.pending) {
      chat.innerHTML =
        head +
        empty(
          '等待里長審核',
          '已送出入房申請。核准後會自動開啟聊天室，也可以先回列表。',
          button('back', '返回列表', 'primary'),
        )
      return
    }
    if (old?.room?.id === a.id && $('#join')) return
    chat.innerHTML =
      head +
      empty(
        '收到私密聊天室邀請',
        (a.access === 'pin' ? '請輸入里長提供的密碼。' : '') +
          '送出申請後，需經里長核准才能閱讀和發言。',
        `<form id="join">${a.access === 'pin' ? '<input name="pin" type="password" aria-label="聊天室密碼" placeholder="聊天室密碼" required maxlength="64" autocomplete="off">' : ''}${submit('申請加入聊天室')}</form>`,
      )
    return
  }
  const body = `<div class="sky">${scenery()}<div class="board">${board(a)}</div><div class="messages" role="log" aria-label="聊天紀錄">${messages(a)}</div></div>`
  const bottom = a.closed
    ? `<div class="readonly">${I('archive')} ${stamp(a.ends)} 已封存，僅供閱讀</div>`
    : `<form id="compose">${icon('emoji', 'face', '選擇表情符號')}<textarea rows="1" placeholder="輸入訊息…" id="message" maxlength="1000" aria-label="輸入訊息">${esc(drafts.get(r) || '')}</textarea><button class="primary send" aria-label="送出訊息">${I('send', 22)}</button></form>`
  if (same && old.room.closed === a.closed) {
    $('.roomhead').outerHTML = head
    $('.board').innerHTML = board(a)
    msg.innerHTML = messages(a)
  } else chat.innerHTML = head + body + bottom
  const list = $('.messages')
  list.scrollTop = nearBottom
    ? list.scrollHeight
    : pos + (same && a.messages[0]?.id < old.room.messages[0]?.id ? list.scrollHeight - height : 0)
  if (focus && $('#message') && !same) $('#message').focus()
}
function board(a) {
  let count = a.closed ? '已封存' : left(a.ends)
  const title = a.kind === 'buy' ? '團購進度' : a.kind === 'poll' ? '里民投票' : '里長公告'
  const bar =
    a.kind === 'buy'
      ? `<div class="meter"><i style="width:${Math.min((a.total / a.goal) * 100, 100)}%"></i></div>`
      : ''
  const txt =
    a.kind === 'buy'
      ? `<b>${a.total}</b> / ${a.goal} ${a.icon === 'berry' ? '盒' : '份'}<span class="sep">·</span>每${a.icon === 'berry' ? '盒' : '份'} NT$ ${a.price}`
      : a.kind === 'poll'
        ? a.options.reduce((s, o) => s + o.count, 0) + ' 人已投票'
        : esc(a.details || '歡迎大家一起討論！')
  let action = a.closed
    ? '查看結果'
    : a.kind === 'buy'
      ? a.qty
        ? '已跟團 × ' + a.qty
        : '我要跟團'
      : a.kind === 'poll'
        ? a.vote != null
          ? '查看投票'
          : '我要投票'
        : '查看詳情'
  return `<div class="card ${a.kind}">${badge(a.icon)}<div class="content"><div class="row"><strong>${title}</strong><span class="countdown">${I('clock', 14)}${count}</span></div>
 <div class="numbers">${txt}</div>${bar}</div>${button('detail', (a.kind === 'buy' && !a.qty && !a.closed ? I('plus', 18) : '') + action, 'cta')}</div>`
}
function messages(a) {
  let date = ''
  let out = a.messages.length >= limit && limit < 5000 ? button('older', '查看更早訊息', 'older') : ''
  for (const x of a.messages) {
    const d = day(x.sent)
    if (d !== date) {
      out += '<div class="date">' + (d === day(now()) ? '今天' : d) + '</div>'
      date = d
    }
    if (x.event === 'order') {
      out += `<div class="orderEvent">${I('bag', 17)}<strong>${esc(x.body)}</strong><time>${hm(x.sent)}</time></div>`
      continue
    }
    out += `<div class="msg ${x.mine ? 'mine' : ''}">${x.mine ? '' : avatar(x.face, x.name)}
 <div class="bubblewrap">${x.mine ? '' : '<div class="sender">' + esc(x.name) + (x.chief ? ' <b class="chief">里長</b>' : '') + '</div>'}
 <div class="line"><div class="bubble">${esc(x.body)}</div><time>${hm(x.sent)}</time></div></div></div>`
  }
  return out || '<div class="date">歡迎加入，來打聲招呼吧！</div>'
}
function sheet(title, content) {
  modal.innerHTML = `<div class="sheethead"><h2>${esc(title)}</h2>${icon('close', 'close', '關閉')}</div><div class="sheetbody">${content}</div>`
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
}
const item = (a, i, t, x = '') =>
  button(a, I(i) + t + '<span class="spacer"></span>' + I('right', 16), 'item', x)
function create() {
  sheet(
    '開聊天室',
    `<form id="create">
 <div class="choices">${['chat', 'buy', 'poll'].map((k) => `<label><input type="radio" name="kind" value="${k}" ${k === 'chat' ? 'checked' : ''}><span>${I(k === 'buy' ? 'bag' : k)}${types[k]}</span></label>`).join('')}</div>
 ${field('聊天室名稱', '<input name="title" placeholder="例如：週末社區野餐" required maxlength="36">')}
 ${field('置頂說明', '<textarea name="details" rows="2" placeholder="活動內容、取貨地點或投票說明" maxlength="400"></textarea>')}
 <div id="extra"></div>
 ${field('加入方式', '<select name="access"><option value="public">全里公開</option><option value="invite">私密（邀請＋里長審核）</option><option value="pin">私密（邀請＋密碼＋里長審核）</option></select>')}
 <div id="secret"></div>
 ${field('自動封存時間（台灣時間）', '<select name="duration"><option value="">不限時間</option><option value="24">24 小時後</option><option value="72">3 天後</option><option value="168">7 天後</option><option value="custom">指定日期與時間</option></select>')}
 <div id="deadline"></div>
 <p class="hint">封存後保留討論與統計，成員只能閱讀。私密房只對里長、受邀者和成員顯示。里長核准後才能進入。</p>
 ${submit('建立聊天室')}</form>`,
  )
}
function detail() {
  const a = state.room
  let html = `<p class="desc">${esc(a.details || '歡迎里民參與討論。')}</p><p class="hint">${I('clock', 16)} ${a.ends ? stamp(a.ends) + (a.closed ? ' 已封存' : ' 截止') : '不限時間'}</p>`
  if (a.summary)
    html +=
      '<div class="summary"><strong>里長結語</strong><p class="desc">' + esc(a.summary) + '</p></div>'
  if (a.kind === 'buy') {
    qty = a.qty || 1
    html += `<h3>${a.total >= a.goal ? '已達標' : '團購進度'} · ${a.total} / ${a.goal} ${a.icon === 'berry' ? '盒' : '份'}</h3><p>單價 NT$ ${a.price} ・ 我的訂單 ${a.qty} ${a.icon === 'berry' ? '盒' : '份'}</p>`
    if (!a.closed)
      html += `<div class="step">${icon('minus', 'minus', '減少數量')}<strong id="qty">${qty}</strong>${icon('plus', 'plus', '增加數量')}<span class="spacer"></span><b id="total">NT$ ${a.price * qty}</b></div><p class="orderHint">${I('chat', 16)}跟團、改單或取消時，聊天室會顯示你的名稱與訂單異動。</p>${button('order', a.qty ? '更新數量' : '確認跟團', 'primary wide')}${a.qty ? button('cancelOrder', '取消我的訂單', 'danger wide') : ''}`
    if (a.orders)
      html += `<details><summary>里長查看明細（${a.orders.length} 人，共 NT$ ${a.price * a.total}）</summary>${a.orders.map((o) => '<p>' + esc(o.name) + ' × ' + o.qty + '</p>').join('')}</details>`
  }
  if (a.kind === 'poll') {
    const n = a.options.reduce((s, o) => s + o.count, 0)
    html += `<h3>${n} 人投票</h3>${a.options.map((o, i) => `<button class="option ${a.vote === i ? 'on' : ''}" data-a="vote" data-x="${i}" ${a.closed ? 'disabled' : ''}><i style="width:${n ? (o.count * 100) / n : 0}%"></i><span>${a.vote === i ? '✓ ' : ''}${esc(o.name)}</span><b>${o.count} 票</b></button>`).join('')}<p class="hint">${a.closed ? '投票已截止' : '點選即投票，截止前可以改選。'}</p>`
  }
  sheet(a.title, html)
}
function share(code = '', villageOnly = false) {
  const url = new URL('./', location.href)
  url.searchParams.set('v', v)
  if (!villageOnly) url.searchParams.set('r', r)
  if (code) url.searchParams.set('invite', code)
  sheet(
    code ? '一次性邀請' : '分享' + (villageOnly ? '里連結' : '聊天室'),
    `
 <p>${code ? '請私下傳給一位本里里民。邀請於 24 小時後或封存時失效。對方申請後，請到「入房審核」核對身分。' : '可分享示範網址。不同裝置的訊息及操作不會同步。'}</p>
 ${code && state.room?.access==='pin' ? '<p class="hint">這間房另有密碼，請將密碼分開告知受邀者。</p>' : ''}
 ${field('連結', '<input id="url" readonly value="' + esc(url.href) + '">')}
 ${button('copy', I('link') + '複製連結', 'primary wide', 'url')}
 ${code ? field('或讓里民在列表下方輸入邀請碼', '<input id="token" readonly value="' + esc(code) + '">') + button('copy', '複製邀請碼', 'wide', 'token') : ''}
 ${config.demo ? '<p class="hint">自行建立的房間和邀請碼只適用同一個瀏覽器，其他裝置各有獨立資料。</p>' : ''}`,
  )
}
function roomReviews() {
  sheet(
    '入房審核',
    state.roomRequests
      .map(
        (x) =>
          `<div class="review"><strong>${esc(x.title)}</strong><small>${esc(x.name)} · ${esc(x.u)}</small>${button('approveRoom', '核准', 'primary', x.id)}${button('rejectRoom', '拒絕', 'danger', x.id)}</div>`,
      )
      .join('') || '<p>目前沒有待審核的入房申請。</p>',
  )
}
function members() {
  sheet(
    '入里申請',
    state.pending
      .map(
        (x) =>
          `<div class="review"><span><strong>${esc(x.name)}</strong> · <small>${esc(x.u)}</small></span>${button('accept', '核准', 'primary', x.u)}${button('reject', '拒絕', 'danger', x.u)}</div>`,
      )
      .join('') || '<p>目前沒有待審核的申請。</p>',
  )
}
async function update(path, data, text) {
  await api(path, data)
  modal.close()
  previous = ''
  await refresh()
  if (text) toast(text)
}
async function click(a, x) {
  const m = state.me,
    A = state.room
  switch (a) {
    case 'reset':
      return sheet(
        '重設示範資料',
        '<p>會清除這個瀏覽器裡的示範訊息、房間和訂單，還原為初始狀態。</p>' +
          button('resetYes', '確定重設', 'wide danger'),
      )
    case 'resetYes':
      await api('reset')
      sessionStorage.removeItem('liffChatPersona')
      location.replace('./')
      return
    case 'home':
    case 'back':
      query = ''
      searching = false
      return go('')
    case 'room':
      return go(x, true, x === r ? invite : '')
    case 'close':
      return modal.close()
    case 'current':
    case 'past':
      closed = a === 'past'
      query = ''
      return go('')
    case 'search':
      searching = !searching
      query = ''
      drawSide()
      $('#filter')?.focus()
      return
    case 'villages':
      return sheet(
        '選擇里別',
        state.villages
          .map((l) =>
            button(
              'village',
              I('pin', 18) +
                esc(l.district) +
                ' ' +
                esc(l.name) +
                '<span class="spacer"></span>' +
                (l.id === v ? I('check') : ''),
              'item',
              l.id,
            ),
          )
          .join(''),
      )
    case 'village':
      return village(x)
    case 'apply':
      return update('apply', {}, '已送出申請')
    case 'profile':
      return sheet(
        config.demo ? '切換示範身分' : '我的帳號',
        config.demo
          ? `<p class="hint">目前使用虛構資料。私密房需受邀並通過里長審核。申請入里可選「新里民」。</p>${config.roster.map(([id, name, f]) => button('user', avatar(f, name) + esc(name) + ' · ' + (id === 'chief' ? '幸福里里長' : id === 'chief2' ? '陽光里里長' : id === 'new' ? '新里民' : '里民') + '<span class="spacer"></span>' + (id === auth ? I('check') : ''), 'item', id)).join('')}${item('shareVillage', 'link', '分享里連結')}${button('reset', '重設示範資料', 'wide danger')}`
          : '<h3>' +
              esc(m.name) +
              '</h3>' +
              item('villages', 'pin', '切換里別') +
              item('shareVillage', 'link', '分享里連結'),
      )
    case 'user':
      if (invite) {
        invite = ''
        route()
      }
      sessionStorage.liffChatPersona = auth = x
      modal.close()
      drafts.clear()
      state = null
      previous = ''
      chat.innerHTML = side.innerHTML = ''
      return refresh()
    case 'redeem':
      return sheet(
        '輸入邀請碼',
        `<form id="redeem">${field('里長提供的一次性邀請碼', '<input name="token" required maxlength="100" placeholder="貼上邀請碼" autocomplete="off">')}<p class="hint">請確認已切換到受邀的里。核准前無法閱讀或傳送訊息。</p>${submit('查看邀請')}</form>`,
      )
    case 'roomReviews':
      await refresh()
      if (!state?.me.chief) return
      return roomReviews()
    case 'approveRoom':
    case 'rejectRoom':
      await update(
        'reviewRoom',
        { request: x, accept: a === 'approveRoom' },
        a === 'approveRoom' ? '已核准入房' : '已拒絕申請',
      )
      return roomReviews()
    case 'members':
      return members()
    case 'accept':
    case 'reject':
      await update('review', { user: x, accept: a === 'accept' }, '已完成審核')
      return members()
    case 'create':
      return create()
    case 'shareVillage':
      return share('', true)
    case 'share':
      return share(A.access !== 'public' ? (await api('invite')).token : '')
    case 'copy': {
      const input = $('#' + x)
      input.select()
      try {
        await navigator.clipboard.writeText(input.value)
      } catch {
        if (!document.execCommand('copy')) {
          input.focus()
          input.select()
          return
        }
      }
      $('[data-x="' + x + '"][data-a="copy"]').textContent = '已複製'
      return
    }
    case 'more':
      return sheet(
        '聊天室選單',
        item('detail', 'info', '活動詳情與結果') +
          (A.closed || (!m.chief && A.access !== 'public')
            ? ''
            : item('share', 'adduser', A.access !== 'public' ? '產生一次性邀請' : '分享聊天室')) +
          (m.chief && !A.closed && A.access !== 'public'
            ? item('roomReviews', 'lock', '入房審核')
            : '') +
          (m.chief && !A.closed ? item('archive', 'archive', '提前封存') : ''),
      )
    case 'archive':
      return sheet(
        '確定要封存嗎？',
        `<form id="archive"><p>封存後無法再發言、跟團或投票。此動作無法復原。</p>${field('里長結語（選填）', '<textarea name="summary" maxlength="400" rows="3" placeholder="記錄討論結論或後續安排"></textarea>')}${submit('確認封存')}</form>`,
      )
    case 'detail':
      return detail()
    case 'plus':
    case 'minus':
      qty = Math.min(99, Math.max(1, qty + (a === 'plus' ? 1 : -1)))
      $('#qty').textContent = qty
      $('#total').textContent = 'NT$ ' + qty * A.price
      return
    case 'cancelOrder':
    case 'order':
      await update('order', { qty: a === 'order' ? qty : 0 })
      if ($('.messages')) $('.messages').scrollTop = $('.messages').scrollHeight
      return
    case 'vote':
      return update('vote', { vote: Number(x) }, '已投給「' + A.options[x].name + '」')
    case 'older':
      limit += 60
      previous = ''
      return refresh()
    case 'emoji':
      return sheet(
        '選擇表情符號',
        '<div class="emojis">' +
          ['👍', '❤️', '😊', '👏', '🙋', '🙏', '😄', '🎉', '🍓', '👌', '🌳', '😁', '🤝', '💪', '✨']
            .map((z) => button('insert', z, '', z))
            .join('') +
          '</div>',
      )
    case 'insert':
      modal.close()
      $('#message').value += x
      drafts.set(r, $('#message').value)
      $('#message').focus()
      return
  }
}
function fail(err) {
  const t = err.message || '無法完成，請稍後再試'
  if (modal.open) {
    $('.error')?.remove()
    const d = document.createElement('p')
    d.className = 'error'
    d.textContent = t
    $('.sheetbody').append(d)
    d.scrollIntoView()
  } else toast(t)
}
document.addEventListener('click', (e) => {
  if (e.target === modal && e.target.getBoundingClientRect().top > e.clientY) modal.close()
  const b = e.target.closest('[data-a]')
  if (!b || b.disabled) return
  b.disabled = true
  click(b.dataset.a, b.dataset.x)
    .catch(fail)
    .finally(() => (b.disabled = false))
})
document.addEventListener('input', (e) => {
  if (e.target.id === 'filter') {
    query = e.target.value
    drawList()
  }
  if (e.target.id === 'message') drafts.set(r, e.target.value)
})
document.addEventListener('keydown', (e) => {
  if (e.target.id === 'message' && e.key === 'Enter' && !e.shiftKey && !e.isComposing && !isPhone()) {
    e.preventDefault()
    $('#compose').requestSubmit()
  }
})
document.addEventListener('change', (e) => {
  const x = e.target.value
  if (e.target.name === 'kind')
    $('#extra').innerHTML =
      x === 'buy'
        ? '<div class="pair">' +
          field('每份單價（元）', '<input name="price" required type="number" min="1" max="999999">') +
          field('目標份數', '<input name="goal" required type="number" min="1" max="999999">') +
          '</div>'
        : x === 'poll'
          ? field('選項（每行一個，2 至 6 項）', '<textarea name="opts" required rows="3"></textarea>')
          : ''
  if (e.target.name === 'access')
    $('#secret').innerHTML =
      x === 'pin'
        ? field(
            '示範密碼（至少 6 碼，勿用真實密碼）',
            '<input type="password" name="pin" minlength="6" maxlength="64" required>',
          )
        : ''
  if (e.target.name === 'duration')
    $('#deadline').innerHTML =
      x === 'custom' ? field('截止日期與時間', '<input type="datetime-local" name="end" required>') : ''
})
async function submitForm(f) {
  const b = Object.fromEntries(new FormData(f))
  if (f.id === 'create') {
    const ends =
      b.duration === 'custom'
        ? Date.parse(b.end + ':00+08:00')
        : b.duration
          ? now() + Number(b.duration) * 3600000
          : null
    const data = await api('create', {
      ...b,
      ends,
      goal: Number(b.goal),
      price: Number(b.price),
      opts: b.opts
        ?.split('\n')
        .map((x) => x.trim())
        .filter(Boolean),
    })
    query = ''
    searching = false
    closed = false
    await go(data.id)
    toast('聊天室已建立')
    return
  }
  if (f.id === 'compose') {
    const el = $('#message'),
      body = el.value,
      id = r
    if (!body.trim()) return
    el.focus()
    await api('send', { body })
    if (el.value === body) {
      drafts.delete(id)
      el.value = ''
    }
    await refresh()
    if ($('.messages')) $('.messages').scrollTop = $('.messages').scrollHeight
  }
  if (f.id === 'redeem') {
    const token = b.token.trim()
    const { id } = await api('resolveInvite', { token })
    return go(id, true, token)
  }
  if (f.id === 'join') {
    await update('join', { pin: b.pin, token: invite }, '申請已送出，請等待里長審核')
  }
  if (f.id === 'archive') {
    await update('archive', b, '已封存聊天室')
  }
}
document.addEventListener('submit', (e) => {
  e.preventDefault()
  const f = e.target
  if (f.dataset.busy) return
  f.dataset.busy = '1'
  submitForm(f)
    .catch(fail)
    .finally(() => delete f.dataset.busy)
})
function showEntry(visible) {
  document.body.classList.toggle('showEntry', visible)
  $('#lineEntry').hidden = !visible
  $('#layout').hidden = visible
  $('#menuBack').hidden = visible || !config.demo
  if (visible) {
    // Ignore any pending state response while the official account is visible.
    tick++
    state = null
    previous = ''
    document.body.classList.remove('pending')
    $('#toast').classList.remove('show')
  }
  fitLayout()
}
async function setupEntry() {
  const { mountEntry } = await import('./entry.js?v=2')
  mountEntry(
    $('#lineEntry'),
    (room) => {
      showEntry(false)
      village('happy', room).catch(fail)
    },
    toast,
  )
  const back = $('#menuBack')
  back.innerHTML = I('back', 16) + '圖文選單'
  back.addEventListener('click', () => {
    v = r = invite = ''
    route(true)
    showEntry(true)
  })
}
function readRoute() {
  const params = new URLSearchParams(location.search)
  v = params.get('v') || ''
  r = params.get('r') || ''
  invite = params.get('invite') || ''
  showEntry(config.demo && !v && !r && !invite)
}
window.addEventListener('popstate', () => {
  if (!config) return
  modal.close()
  const fromEntry = !$('#lineEntry').hidden
  readRoute()
  previous = ''
  query = ''
  searching = closed = false
  refresh(fromEntry).catch(fail)
})
async function boot() {
  config = await api('config')
  auth = sessionStorage.liffChatPersona || 'chief'
  if (new URLSearchParams(location.search).has('invite') && auth === 'chief') auth = 'lin'
  sessionStorage.liffChatPersona = auth
  if (config.demo) await setupEntry()
  readRoute()
  await refresh(true)
  setInterval(async () => {
    if (document.hidden || !state || modal.open) return
    try {
      await refresh()
    } catch (e) {
      if (!offline) fail(e)
      offline = true
    }
  }, 2500)
}
boot().catch((e) => {
  document.body.classList.add('pending')
  chat.innerHTML = empty('無法開啟聊天室', e.message, '<a href="./">回到首頁</a>')
})
