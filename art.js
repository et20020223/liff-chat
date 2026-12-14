const paths = {
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1116 0 M15 10a3 3 0 11-6 0 3 3 0 116 0',
  down: 'M6 9l6 6 6-6',
  right: 'M9 6l6 6-6 6',
  back: 'M14 5l-7 7 7 7',
  close: 'M6 6l12 12M18 6L6 18',
  plus: 'M5 12h14M12 5v14',
  minus: 'M5 12h14',
  clock: 'M21.5 12a9.5 9.5 0 11-19 0 9.5 9.5 0 1119 0M12 6v6l4 2',
  search: 'M17 10a7 7 0 11-14 0 7 7 0 1114 0M15 15l6 6',
  lock: 'M5 10h14v11H5zM8 10V7a4 4 0 018 0v3M12 15v2',
  people:
    'M15 21v-2q0-5-6-5t-6 5v2M12.5 7.5a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0M16 4q6 3 0 7M17 14q5 1 5 7',
  share: 'M17 9V4L6 15q2-6 11-6ZM17 4H10M4 9v10q0 1 2 1h12q2 0 2-2v-5',
  link: 'M9 15l6-6M10 7l2-2a5 5 0 017 7l-2 2M14 17l-2 2a5 5 0 01-7-7l2-2',
  check: 'M4 12l5 5L20 6',
  archive: 'M3 4h18v5H3ZM5 9v11h14V9M10 13h4',
  bag: 'M5 7h14l2 14H3ZM9 10V6a3 3 0 016 0v4',
  more: 'M4 12h.1M12 12h.1M20 12h.1',
  face: 'M22 12a10 10 0 11-20 0 10 10 0 1120 0M9 10h.1M15 10h.1M8 14q4 6 8 0',
  send: 'M3 3l18 9-18 9 3-9zM6 12h15',
  chat: 'M21 11.5a9 9 0 01-9 9 10 10 0 01-4-.9L3 21l1.5-5A9 9 0 1121 11.5ZM8 10h8M8 14h5',
  adduser: 'M16 21q0-7-7-7t-7 7M13 7a4 4 0 11-8 0 4 4 0 018 0M19 7v6M16 10h6',
  info: 'M22 12a10 10 0 11-20 0 10 10 0 1120 0M12 11v6M12 7v.2',
  poll: 'M5 19v-6M12 19V5M19 19V9',
  edit: 'M4 15L16 3l5 5L9 20l-6 1zM13 6l5 5',
}
export const I = (name, size = 20) =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="${name === 'more' ? 4 : 2}" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[name]}"/></svg>`
const berry = `<path fill="#eb444b" d="M7 24C8 11 24 12 31 15C47 8 59 17 56 31Q51 53 33 59C21 59 4 38 7 24Z"/><path fill="#ff6264" d="M9 30Q6 12 30 16Q44 21 34 40T9 30"/><path fill="#409466" d="M31 15Q18 3 10 9L21 16Q10 18 8 25L25 21L24 30L34 21Q46 26 50 24L42 17L54 10Q45 7 35 13L38 5L33 4Z"/><path d="M16 29l1 2m10 3 1 2m11-7 1 2m7 4-1 2M23 41l1 2m12-3v2m-4 6v2" stroke="#fff1a6" stroke-width="3" stroke-linecap="round"/>`
const art = {
  berry: ['#ffebe7', `<g transform="rotate(15 32 32)">${berry}</g>`],
  tree: [
    '#e1f5e7',
    `<path fill="#84c958" d="M42 6L28 32h5l-8 12h34l-9-12h6Z"/><rect x="40" y="36" width="5" height="18" fill="#956344"/><path fill="#38a76d" d="M11 25C4 5 36 0 37 21C53 38 31 48 24 42C5 50 0 31 11 25Z"/><path stroke="#80543d" d="M23 26V54M16 30l7 7 7-8" stroke-width="4" fill="none" stroke-linecap="round"/><path stroke="#83ba56" d="M8 55h47" stroke-width="4" stroke-linecap="round"/>`,
  ],
  house: [
    '#fff0d4',
    `<path fill="#fffdf5" d="M10 26L32 8L54 26V55H10Z"/><path fill="#ffbd56" d="M10 32L32 14L54 32V39L32 23L10 39Z"/><path fill="#ed7641" d="M3 28L32 4L61 28L56 34L32 15L8 34Z"/><path fill="#9c6442" d="M18 55V37h12v18"/><path fill="#54bfe2" d="M36 35h11v11H36Z"/><circle cx="53" cy="48" r="8" fill="#74b562"/>`,
  ],
  shield: [
    '#e3edff',
    `<path fill="#5586db" d="M32 4Q42 11 56 11V28Q54 49 32 60Q9 49 8 28V11Q21 11 32 4Z"/><path fill="#3265b8" d="M32 12Q43 18 49 18V28Q48 44 32 52Z"/><path d="M20 29l8 8 15-16" stroke="white" stroke-linecap="round" stroke-linejoin="round" stroke-width="6" fill="none"/>`,
  ],
  broom: [
    '#fff1dd',
    `<g transform="rotate(34 32 32)"><rect x="29" y="-2" width="6" height="42" rx="3" fill="#996046"/><path fill="#f5ad3b" d="M24 26h16l10 27q-18 9-37 0Z"/><path stroke="#dd742a" d="M22 33h20M26 42l-5 13m12-12-1 13m6-14 4 13" stroke-width="3"/></g><path fill="#ffc02c" d="M13 5l3 7 7 3-7 2-3 8-3-8-7-2 7-3ZM52 31l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z"/>`,
  ],
  heart: ['#ffe7f2', `<path fill="#ed6586" d="M32 56C-17 26 16-5 32 17C48-5 81 26 32 56"/>`],
  bag: [
    '#ffefd2',
    `<path fill="#f29131" d="M12 19h40l5 37H7Z"/><path stroke="white" stroke-width="5" fill="none" d="M22 25V15a10 10 0 0120 0v10M23 36q9 14 18 0"/>`,
  ],
  vote: [
    '#dff5eb',
    `<path fill="white" d="M12 6h40v52H12z"/><path stroke="#259a84" stroke-width="6" fill="none" d="M20 21l9 9 15-16M20 43h24"/>`,
  ],
}
export function badge(icon) {
  let [color, path] = art[icon] || art.house
  return `<span class="badge" style="background:${color}"><svg viewBox="-9 -9 82 82">${path}</svg></span>`
}
export function avatar(face, name) {
  if (face < 0)
    return '<span class="av letter">' + (name || '里').replace(/[<>&]/g, '').slice(0, 1) + '</span>'
  const female = [1, 3, 5].includes(face),
    hair = ['#3d4049', '#513121', '#283045', '#544039', '#343849', '#392f30', '#564237'][face],
    bg = ['#c7e6ff', '#ffdccb', '#cceadd', '#ffe1a9', '#d4e9fb', '#ffdbd3', '#b3e8eb'][face]
  return `<svg class="av" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="${bg}"/>
 <path fill="${hair}" d="${female ? 'M6 52Q2 25 12 15Q18 3 33 5Q61 4 58 52Z' : 'M11 33Q3 11 17 11Q21 2 41 5Q59 8 53 33Z'}"/>
 <path d="M7 68Q9 47 32 47T57 68" fill="${['#2360a5', '#f48658', '#347c75', '#bf6c61', '#efaa26', '#7464aa', '#428b6a'][face]}"/><path d="M22 50l10 15 10-15" fill="white"/>
 <path fill="#ffd0a1" d="M13 26Q5 21 7 32Q8 37 13 37C15 59 49 59 51 37Q57 36 57 29Q57 23 51 26C51 6 12 5 13 26"/>
 <path fill="${hair}" d="${female ? 'M10 33Q5 7 31 7T54 31Q44 26 39 16Q24 30 16 25L14 36Z' : face === 2 ? 'M11 29Q2 10 11 11L12 4L21 8Q52-6 53 28L43 17Q27 22 16 19L14 29Z' : 'M11 29Q7 7 33 7T52 29L46 19Q35 21 24 15L17 21L14 29Z'}"/>
 <g fill="#422f2c"><ellipse cx="24" cy="31" rx="1.8" ry="2.6"/><ellipse cx="40" cy="31" rx="1.8" ry="2.6"/></g>
 <path d="M26 40q6 6 12 0" stroke="#9a4934" stroke-width="2" stroke-linecap="round" fill="none"/>
 <path stroke="#f69e7e" stroke-linecap="round" stroke-width="3" d="M18 37h3m22 0h3"/>
 ${[0, 3, 4].includes(face) ? '<g fill="none" stroke="#3d3840" stroke-width="2"><rect x="15" y="26" width="15" height="11" rx="5"/><rect x="34" y="26" width="15" height="11" rx="5"/><path d="M30 30h4"/></g>' : ''}
 </svg>`
}
export function scenery() {
  let houses = ''
  for (const [i, x] of [0, 76, 143, 209, 277, 342, 422, 490, 566, 638, 713, 787, 850].entries()) {
    const col = ['#f3bb73', '#fff7dc', '#9ccfd0', '#ffdaaa', '#f6efe5'][i % 5],
      y = [53, 71, 93, 69, 97, 102, 105, 98, 87, 69, 65, 40, 76][i]
    houses += `<g transform="translate(${x} ${y})"><rect width="68" height="110" fill="${col}"/><path d="${i % 3 ? 'M-4 0L34 -26L72 0Z' : 'M-3 -6H71V2H-3Z'}" fill="${i % 2 ? '#f48c69' : '#6b99b1'}"/><path d="M10 14h12v16H10zm18 0h12v16H28zm18 0h12v16H46zM10 45h12v15H10zm18 0h12v15H28zm18 0h12v15H46z" fill="#8ab6c9"/>${i % 3 ? '' : '<path d="M-3 36h74l4 12H-7Z" fill="#ff915e"/><path stroke="#fffce8" stroke-width="9" d="M7 36v12m18-12v12m18-12v12m18-12v12"/>'}</g>`
  }
  return `<svg class="scenery" viewBox="0 0 900 140" aria-hidden="true"><path fill="#b0dccc" d="M0 20Q160 21 382 104Q626 50 900 4V140H0Z"/>${houses}${[12, 94, 167, 260, 325, 525, 643, 724, 832, 895].map((x, i) => `<g transform="translate(${x} ${(i % 3) * 15 + 72})"><ellipse rx="28" ry="43" fill="${i % 2 ? '#99c76d' : '#64b399'}"/><path d="M0 -16V70M0 4L-12 -6M0 15L14 3" fill="none" stroke="#689173" stroke-width="5" stroke-linecap="round"/></g>`).join('')}<path d="M0 127Q120 108 419 144Q803 109 900 122V140H0Z" fill="#a0ce76"/></svg>`
}
