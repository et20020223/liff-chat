import { I } from './art.js'

const steps = [
  ['打開集章地圖', '點擊圖釘或「景點清單」<br>開啟景點小卡', '點下方選單「揪生活」隨時開啟集章地圖'],
  ['選擇景點', '看看景點介紹<br>挑選想去的地方', '跟著地圖探索條通街區'],
  ['到站集章', '抵達指定景點後<br>開啟景點小卡集章', '繼續探索下一個景點'],
]
function miniPhone(step) {
  const pictures = [
    '<svg viewBox="0 0 90 136" preserveAspectRatio="none" width="100%" height="100%"><path stroke="#dceeed" stroke-width="9" d="M-5 126L95 26"/><path stroke="#c8d9db" stroke-width="9" d="M-5 39L95 109"/><circle cx="26" cy="26" r="7.5" fill="#09ba87"/><circle cx="70" cy="55" r="8" fill="#ff7410" stroke="white"/><circle cx="43" cy="105" r="8" fill="#387ff9" stroke="white"/></svg>',
    ['pin', 'pin', 'pin'].map((icon) => '<span>' + I(icon, 14) + '</span>').join(''),
    I('pin', 30) + '<b>集章</b>',
  ]
  return `<div class="miniPhone" aria-hidden="true"><div>${pictures[step]}</div></div>`
}
function guide([headline, text, footer], i) {
  return `<div class="oaCard oaPaper">
    <div class="oaAwning"></div>
    <span class="oaLabel">集章地圖怎麼用？</span>
    <div class="oaLesson">${miniPhone(i)}
      <div><span class="oaLabel">STEP ${i + 1}</span><strong>${headline}</strong><div>${text}</div></div>
    </div>
    <div class="oaFootnote">${footer}</div>
  </div>`
}

const stampMap = `<svg class="oaMap" viewBox="0 0 220 114" aria-hidden="true">
  <circle cx="185" cy="74" r="32" fill="#fc840b" stroke="white" stroke-width="2"/>
  <circle cx="185" cy="74" r="18" fill="#ffa100"/>
  <path d="M179 78q6 6 12 0" stroke="#143362" fill="none" stroke-width="2.8" stroke-linecap="round"/>
  <circle cx="179" cy="70" r="2.5" fill="#143362"/><circle cx="191" cy="70" r="2.5" fill="#143362"/>
  <g transform="translate(8 5) rotate(2 80 50)">
    <rect width="160" height="99" rx="16" fill="white" stroke="#ffda72"/>
    <rect x="9" y="9" width="142" height="18" rx="6" fill="#eef5ff"/>
    <text x="80" y="22" text-anchor="middle" font-weight="800" font-size="11" fill="#154c8a">集章地圖</text>
    <rect x="26" y="32" width="108" height="58" rx="4" fill="#f7f9fb"/>
    <path d="M41 44L68 66L98 54L119 76" fill="none" stroke="#fb8000" stroke-width="2.5" stroke-dasharray="4 2"/>
    ${[
      [41, 44],
      [68, 66],
      [98, 54],
      [119, 76],
    ]
      .map(
        ([x, y], i) =>
          `<circle cx="${x}" cy="${y}" r="6.2" fill="#ff8000"/><text x="${x}" y="${y + 3.2}" text-anchor="middle" font-weight="800" font-size="9" fill="white">${i + 1}</text>`,
      )
      .join('')}
  </g>
</svg>`
const panel = `<button class="oaHero oaPaper" aria-label="點我看集章地圖" data-guide>
    <span class="oaAwning"></span>${stampMap}
    <span class="oaTitle"><b>揪里嗨</b>條通散步<strong>午後藝遊時光</strong>
      <span class="oaLabel">點我看集章地圖 ▶</span>
    </span>
  </button>
  <div class="oaTiles">
    <button><span><svg viewBox="0 0 28 28" stroke="white" stroke-width="2.4" fill="none" stroke-linecap="round"><rect x="3.5" y="5" width="21" height="21" rx="4"/><path d="M3.5 12h21M9 2v5m10-5v5"/><circle cx="10" cy="18" r="1.2"/><circle cx="18" cy="18" r="1.2"/></svg></span>精彩活動</button>
    <button><span><svg viewBox="0 0 28 28" fill="white"><path d="M2 13L14 2l12 11h-3v11h-7v-7h-4v7H5V13Z"/></svg></span>生活服務</button>
    <button data-room="" aria-label="里長聊天室"><span>${I('chat', 26)}</span>里長聊天室<small>點我體驗</small></button>
  </div>`

export function mountEntry(root, enter, notify) {
  root.innerHTML = `<div class="oaPhone">
    <div class="oaStatus" aria-hidden="true"><b>23:10 ☾</b><i></i>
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
      <div class="oaPrevious"><small>09:59</small></div>
      <div class="oaMessage"><span class="oaAvatar">揪里嗨</span><div class="oaSlides" tabindex="0" aria-label="集章地圖教學，可左右滑動">${steps.map(guide).join('')}</div></div>
      <div class="oaPager"><small>09:59</small></div>
    </div></div>
    <div id="oaMenu">
      <div class="oaTabs" role="group" aria-label="圖文選單分類"><button aria-pressed="true" data-guide>揪生活</button><button>揪好康</button><button>揪社區</button></div>
      ${panel}
    </div>
    <button class="oaToggle" aria-controls="oaMenu" aria-expanded="true">
      <svg width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="1" y="1" width="18" height="14" rx="2"/><path d="M4 5h2m1 0h2m2 0h2m1 0h2M4 8h2m1 0h2m2 0h2m1 0h2M6 11h8"/></svg>
      <span>點擊關閉選單</span>${I('down', 14)}
    </button>
  </div>`
  const menu = root.querySelector('#oaMenu')
  const slides = root.querySelector('.oaSlides')
  root.addEventListener('click', (event) => {
    const b = event.target.closest('button')
    if (!b) return
    if (b.hasAttribute('aria-controls')) {
      menu.hidden = !menu.hidden
      root
        .querySelectorAll('[aria-controls]')
        .forEach((el) => el.setAttribute('aria-expanded', String(!menu.hidden)))
      root.querySelector('.oaToggle span').textContent = menu.hidden ? '點擊開啟選單' : '點擊關閉選單'
    } else if (b.hasAttribute('data-guide')) {
      slides.scrollLeft = 0
      notify('集章地圖操作請參考上方教學卡')
    } else if (b.dataset.room !== undefined) {
      enter(b.dataset.room)
    } else {
      notify('此為圖文選單示範，請點右下角「里長聊天室」')
    }
  })
}
