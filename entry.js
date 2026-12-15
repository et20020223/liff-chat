import { I, scenery } from './art.js'

// These shortcuts use the same demo rooms as the regular village links.
const menus = [
  [
    '揪生活',
    '一起愛護家園',
    '週末淨街行動',
    'clean',
    [
      ['heart', '志工小隊', 'help'],
      ['people', '里民交流', 'life'],
      ['pin', '淨街活動', 'clean'],
    ],
  ],
  [
    '揪好康',
    '鄰居一起買',
    '大湖草莓團購',
    'berry',
    [
      ['chat', '里民交流', 'life'],
      ['poll', '公園票選', 'park'],
      ['bag', '草莓團購', 'berry'],
    ],
  ],
  [
    '揪社區',
    '揪鄰居・聊里事',
    '里長聊天室',
    '',
    [
      ['bag', '社區團購', 'berry'],
      ['poll', '里民投票', 'park'],
      ['chat', '里長聊天室', ''],
    ],
  ],
]
const steps = [
  ['打開聊天室', '點下方「揪社區」的<br>「里長聊天室」', '跟里長、鄰居一起聊聊吧！'],
  ['挑一個話題', '選擇感興趣的房間<br>看看里內大小事', '團購、投票、討論都在這裡'],
  ['一起來跟團', '點「我要跟團」<br>選好數量再確認', '確認後會自動送出跟團訊息'],
]

function miniPhone(step) {
  const pictures = [
    '<img src="./logo.svg" alt=""><div class="miniTiles"><i></i><i></i><i></i></div>',
    ['bag', 'poll', 'chat'].map((icon) => '<span>' + I(icon, 14) + '</span>').join(''),
    I('bag', 30) + '<b>＋1</b>',
  ]
  return `<div class="miniPhone" aria-hidden="true"><div>${pictures[step]}</div></div>`
}
function guide([headline, text, footer], i) {
  return `<div class="oaCard oaPaper">
    <div class="oaAwning"></div>
    <span class="oaLabel">里長聊天室怎麼用？</span>
    <div class="oaLesson">${miniPhone(i)}
      <div><span class="oaLabel">STEP ${i + 1}</span><strong>${headline}</strong><div>${text}</div></div>
    </div>
    <div class="oaFootnote">${footer}</div>
  </div>`
}

const mascots = `<svg class="oaFriends" viewBox="0 0 162 104" aria-hidden="true">
  <path fill="#ffac16" d="M75 18l-7-16 12 5 5-7 4 19z"/>
  <g stroke="#fff" stroke-width="3.6" stroke-linejoin="round">
    <path fill="#2461a3" d="M29 71C-5 55 4 13 49 12c46-2 58 43 24 60q-13 8-30 6L18 87Z"/>
    <path fill="#ff900c" d="M135 86c37-16 25-60-18-60-46 0-57 47-20 61q11 5 23 4l24 8Z"/>
  </g>
  <g fill="none" stroke-linecap="round" stroke-width="4">
    <path stroke="#fff" d="M36 39v3m22-3v3M41 52q7 8 14 0"/>
    <path stroke="#153d6a" d="M98 55q4-6 8 0m13 0q4-6 8 0m-22 10q8 9 16 0"/>
    <path stroke="#ffad98" stroke-width="5" d="M29 49h4m29 0h4m27 14h4m31 0h4"/>
  </g>
  <path fill="#ff695e" d="M116 17C91 7 109-6 114 6c8-12 19 2 2 11"/>
</svg>`

function panel(index) {
  const [, subtitle, title, target, tiles] = menus[index]
  return `<button class="oaHero oaPaper" data-room="${target}" aria-label="開啟${title}">
    <span class="oaAwning"></span>
    ${scenery()}${mascots}
    <span class="oaTitle"><span>${subtitle}</span><strong>${title}</strong>
      <span class="oaLabel">點我進入 ${I('right', 13)}</span>
    </span>
  </button>
  <div class="oaTiles">${tiles
    .map(
      ([icon, label, room], i) => `
    <button data-room="${room}" aria-label="${label}">
      <span>${icon === 'heart' ? '<svg viewBox="0 0 24 24" width="26" fill="currentColor"><path d="M12 21C-9 8 7-3 12 6c5-9 21 2 0 15"/></svg>' : I(icon, 26)}</span>
      ${label}${i === 2 ? '<small>點我體驗</small>' : ''}
    </button>`,
    )
    .join('')}
  </div>`
}

export function mountEntry(root, enter) {
  root.innerHTML = `<div class="oaPhone">
    <div class="oaStatus" aria-hidden="true"><b>09:41</b><i></i>
      <svg width="65" height="14" viewBox="0 0 65 14" fill="white">
        <path d="M1 12V9h3v3m1 0V7h3v5m1 0V5h3v7m1 0V2h3v10"/>
        <path d="M21 5Q29-2 37 5M24 8Q29 3 34 8M27 11q2-2 4 0" fill="none" stroke="white" stroke-width="2"/>
        <rect x="43" y="2" width="19" height="10" rx="3" fill="none" stroke="white"/><rect x="45" y="4" width="14" height="6" rx="1"/><path d="M64 5h1v4h-1z"/>
      </svg>
    </div>
    <div class="oaTop">
      <span aria-hidden="true">${I('back', 23)}28</span>
      <div><strong><svg width="16" height="18" viewBox="0 0 18 20" aria-hidden="true"><path fill="#56a9ff" d="M9 0L17 3V10Q17 16 9 20Q1 16 1 10V3Z"/><path d="M5 9l3 3 5-5" fill="none" stroke="#142639" stroke-width="2.2"/></svg>揪里嗨</strong><small>此官方帳號正在自動回覆訊息</small></div>
      ${I('search', 22)}
      <button aria-label="切換圖文選單" aria-controls="oaMenu" aria-expanded="true"><svg width="20" height="20" viewBox="0 0 20 20"><path stroke="currentColor" stroke-width="1.8" d="M2 4h16M2 10h16M2 16h16"/></svg></button>
    </div>
    <div class="oaFeed"><div class="oaHistory">
      <div class="oaDate">今天</div>
      <div class="oaMessage"><span class="oaAvatar">揪里嗨</span><span>歡迎來到幸福里！一起來聊聊吧 👋</span><small>09:40</small></div>
      <div class="oaMessage"><span class="oaAvatar">揪里嗨</span><div class="oaSlides" tabindex="0" aria-label="聊天室使用教學，可左右滑動">${steps.map(guide).join('')}</div></div>
      <div class="oaPager">${steps.map((_, i) => `<button aria-label="教學第 ${i + 1} 頁" aria-pressed="${!i}" data-slide="${i}"></button>`).join('')}<small>09:41</small></div>
    </div></div>
    <div id="oaMenu">
      <div class="oaTabs" role="group" aria-label="圖文選單分類">${menus.map(([name], i) => `<button data-menu="${i}" aria-pressed="${i === 2}">${name}</button>`).join('')}</div>
      <div class="oaPanel">${panel(2)}</div>
    </div>
    <button class="oaToggle" aria-controls="oaMenu" aria-expanded="true">
      <svg width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="1" y="1" width="18" height="14" rx="2"/><path d="M4 5h2m1 0h2m2 0h2m1 0h2M4 8h2m1 0h2m2 0h2m1 0h2M6 11h8"/></svg>
      <span>點擊關閉選單</span>${I('down', 14)}
    </button>
  </div>`
  const menu = root.querySelector('#oaMenu')
  const slides = root.querySelector('.oaSlides')
  const dots = root.querySelectorAll('[data-slide]')
  const tabs = root.querySelectorAll('[data-menu]')
  const stepWidth = () => slides.children[1].offsetLeft - slides.children[0].offsetLeft
  slides.addEventListener('scroll', () => {
    const current = Math.round(slides.scrollLeft / stepWidth())
    dots.forEach((dot, i) => dot.setAttribute('aria-pressed', String(i === current)))
  })
  root.addEventListener('click', (event) => {
    const b = event.target.closest('button')
    if (!b) return
    if (b.hasAttribute('aria-controls')) {
      menu.hidden = !menu.hidden
      root
        .querySelectorAll('[aria-controls]')
        .forEach((el) => el.setAttribute('aria-expanded', String(!menu.hidden)))
      root.querySelector('.oaToggle span').textContent = menu.hidden ? '點擊開啟選單' : '點擊關閉選單'
    } else if (b.dataset.slide !== undefined) {
      slides.scrollLeft = Number(b.dataset.slide) * stepWidth()
    } else if (b.dataset.menu !== undefined) {
      tabs.forEach((tab) => tab.setAttribute('aria-pressed', String(tab === b)))
      root.querySelector('.oaPanel').innerHTML = panel(Number(b.dataset.menu))
    } else if (b.dataset.room !== undefined) {
      enter(b.dataset.room)
    }
  })
}
