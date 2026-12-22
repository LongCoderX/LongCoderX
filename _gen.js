const fs = require('fs');
const rows = [
  ['VIBE CODING', 100, '需求 / 设计 / 上线', '#ffcd75', true],
  ['PROMPT CRAFT', 96, 'overlay / 模型适配', '#38b764', false],
  ['AGENT TOOLING', 92, 'Pi 扩展 / Skill / CLI', '#41a6f6', false],
  ['TYPESCRIPT / NODE', 88, '前端 / 脚本 / 打包', '#b13e53', false],
  ['SHIP IT', 90, '迭代 / 复盘 / 回滚', '#7b5ea7', false]
];
const W = 860, PAD = 22, ROW = 48, SEGS = 24, SEGW = 13, SEGGAP = 3, BARX = 196, BARW = SEGS * (SEGW + SEGGAP);
const VALX = BARX + BARW + 14, DESCX = VALX + 58;
const H = PAD * 2 + rows.length * ROW - 14;
const L = [];
L.push('<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Skill tree: Vibe Coding MAX, Prompt Craft 96, Agent Tooling 92, TypeScript Node 88, Ship It 90">');
L.push('<style>.lab{font-family:Courier New,ui-monospace,monospace;font-size:14px;font-weight:bold;letter-spacing:1px}.val{font-family:Courier New,ui-monospace,monospace;font-size:14px;font-weight:bold}.dsc{font-family:Courier New,ui-monospace,monospace;font-size:13px}</style>');
rows.forEach(function (r, i) {
  const y = PAD + i * ROW, name = r[0], val = r[1], desc = r[2], color = r[3], max = r[4];
  const filled = Math.round(val / 100 * SEGS);
  L.push('<text class="lab" x="' + PAD + '" y="' + (y + 18) + '" fill="' + (max ? '#ffcd75' : '#cfd6ee') + '">' + name + '</text>');
  L.push('<rect x="' + BARX + '" y="' + (y + 22) + '" width="' + BARW + '" height="2" fill="#2b3050"/>');
  for (let s = 0; s < SEGS; s++) {
    const x = BARX + s * (SEGW + SEGGAP), on = s < filled;
    L.push('<rect x="' + x + '" y="' + y + '" width="' + SEGW + '" height="20" fill="' + (on ? color : '#2b3050') + '"' + (on ? '' : ' opacity="0.45"') + '/>');
  }
  L.push('<text class="val" x="' + VALX + '" y="' + (y + 16) + '" fill="' + color + '">' + (val === 100 ? 'MAX' : String(val)) + '</text>');
  L.push('<text class="dsc" x="' + DESCX + '" y="' + (y + 15) + '" fill="#8b93b0">' + desc + '</text>');
});
L.push('</svg>');
const svg = L.join('\n');
const bad = svg.match(/&(?!(amp|lt|gt|quot|apos);)/g);
fs.writeFileSync('skill-bars.svg', svg);
console.log('size', svg.length, '| bare-amp:', bad ? bad.length : 0, '| rightEdge:', DESCX + 13 * 10, '/', W);
