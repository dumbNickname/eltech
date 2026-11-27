// Builds board.html and hero.html from the shared geometry in gen.cjs.
const fs = require('fs');
const path = require('path');
const OUT = path.resolve(__dirname, '..');

// Polish typesetting: nbsp after one-letter words and between number and unit, text nodes only.
function nbsp(html) {
  let skip = 0;
  return html.split(/(<[^>]+>)/).map((seg) => {
    if (seg.startsWith('<')) {
      const m = seg.match(/^<\/?(style|svg|script|title)\b/i);
      if (m) skip += seg[1] === '/' ? -1 : 1;
      return seg;
    }
    if (skip > 0) return seg;
    return seg
      .replace(/(^|[\s(„])([wzioauWZIOAU]) /g, '$1$2&nbsp;')
      .replace(/(^|[\s(„])([wzioauWZIOAU]) /g, '$1$2&nbsp;')
      .replace(/(\d) (V|Hz|kV|lat|mm|px|s|kB|zł|%)(?=[\s.,;:)]|$)/g, '$1&nbsp;$2')
      .replace(/ – /g, '&nbsp;– ');
  }).join('');
}

module.exports = function build(g) {
  const { C, f, ribbonFn, armY, sinePts, polyD, eFrame, eArm, ARM, WM, WM_TOP, WM_H, CAP, EW, S, lockup, symbol, smallE, SM32, favicon, HUMP, sineY, minRadius } = g;
  const strip = (s) => s.replace('<svg ', '<svg aria-hidden="true" ');
  const sized = (s, w, h) => strip(s).replace('<svg ', `<svg width="${w}" height="${h}" `);

  const LOGO_LIGHT = lockup(C.ink, C.signal);
  const LOGO_DARK = lockup(C.white, C.signal);
  const LOGO_MONO = lockup(C.mono, C.mono);
  const SYM_LIGHT = symbol(C.ink, C.signal);
  const SYM_DARK = symbol(C.white, C.signal);
  const SYM_MONO = symbol(C.mono, C.mono);
  const SMALL_L = smallE(SM32, C.ink, C.signal);
  const SMALL_D = smallE(SM32, C.white, C.signal);
  const FAV_L = favicon(), FAV_D = FAV_L;
  const LOGO_SMALL_L = lockup(C.ink, C.signal, true);
  const LOGO_SMALL_D = lockup(C.white, C.signal, true);
  const LW = WM.width, LH = WM_H;
  // tight E (no padding) for the hero still and the size ladder
  const eTight = (ink, pad = 0) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} ${-2 - pad} ${EW + 2 * pad} ${104 + 2 * pad}"><path fill="${C.signal}" d="${eArm()}"/><path fill="${ink}" d="${eFrame()}"/></svg>`;
  const ET_L = eTight(C.ink), ET_D = eTight(C.white), ET_HERO = eTight(C.white, 8);

  const waveD = (o, N = 120) => polyD(sinePts(o, N));
  const armPts = (a, xa, xb, N = 160) => { const p = []; for (let i = 0; i <= N; i++) { const x = xa + ((xb - xa) * i) / N; p.push([x, armY(x, a)]); } return p; };

  // largest amplitude that keeps the ribbon clean (min radius >= half stroke)
  const fitA = (a, hs = 8.05) => { let lo = 1, hi = 40; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (minRadius({ ...a, A: m }) > hs) lo = m; else hi = m; } return lo; };

  // Section edge: dark area above a slow sine, thick signal ribbon riding on the edge.
  function edge(top, bottom, ribbonColor, periods = 1, A = 26) {
    const W = 1440, H = 120, o = { x0: 0, lambda: W / periods, cy: 60, A, xa: -10, xb: W + 10 };
    const pts = sinePts(o, 240);
    return `<svg class="edge" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true" style="background:${bottom}">
      <path fill="${top}" d="${polyD(pts)}L${W + 10} -1L-10 -1Z"/>
      <path fill="none" stroke="${ribbonColor}" stroke-width="18" vector-effect="non-scaling-stroke" d="${polyD(pts)}"/></svg>`;
  }

  function stepIcon(frac) {
    const o = { x0: 8, lambda: 64, cy: 24, A: 12, xa: 8, xb: 8 + 64 * frac };
    return `<svg viewBox="0 0 80 48" aria-hidden="true"><path d="${waveD({ ...o, xa: 8, xb: 72 })}" fill="none" stroke="${C.line}" stroke-width="8"/>
      <path d="${waveD(o, 80)}" fill="none" stroke="${C.signal}" stroke-width="8"/></svg>`;
  }
  const tick = `<svg viewBox="0 0 26 18" aria-hidden="true"><path d="${polyD(armPts({ x0: 1, x1: 25, cy: 9, A: 7, n: 1 }, 1, 25, 40))}" fill="none" stroke="${C.signal}" stroke-width="3.5"/></svg>`;

  // real icons
  const phoneIcon = (c = 'currentColor') => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="${c}" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>`;
  const mailIcon = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" d="M3 5h18v14H3z"/><path fill="none" stroke="currentColor" stroke-width="2" d="M3 6l9 7 9-7"/></svg>`;
  const pinIcon = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>`;
  const camIcon = `<svg viewBox="0 0 48 48" aria-hidden="true" class="cam"><path fill="none" stroke="currentColor" stroke-width="3" d="M6 14h9l3-5h12l3 5h9v24H6z"/><circle cx="24" cy="26" r="7" fill="none" stroke="currentColor" stroke-width="3"/></svg>`;

  function svcIcon(k) {
    const st = `fill="none" stroke="${C.ink}" stroke-width="5"`;
    const sg = `fill="none" stroke="${C.signal}" stroke-width="5"`;
    const w = (o) => waveD(o, 60);
    const b = {
      house: `<path ${st} d="M6 22L24 7L42 22V42H6Z"/><path ${sg} d="${w({ x0: 14, lambda: 20, cy: 30, A: 4, xa: 14, xb: 34 })}"/>`,
      board: `<rect ${st} x="6" y="6" width="36" height="36"/><path ${st} d="M6 20H42"/><path fill="${C.signal}" d="M12 26h6v10h-6zM21 26h6v10h-6zM30 26h6v10h-6z"/>`,
      socket: `<rect ${st} x="5" y="5" width="38" height="38" rx="9"/><circle cx="24" cy="24" r="11" fill="none" stroke="${C.signal}" stroke-width="4"/><circle cx="19" cy="25" r="2.5" fill="${C.ink}"/><circle cx="29" cy="25" r="2.5" fill="${C.ink}"/>`,
      fault: `<path ${st} d="${w({ x0: 2, lambda: 44, cy: 24, A: 12, xa: 2, xb: 19 })}"/><path ${sg} d="${w({ x0: 2, lambda: 44, cy: 24, A: 12, xa: 29, xb: 46 })}"/><path fill="${C.signal}" d="M21 21h6v6h-6z"/>`,
    }[k];
    return `<svg class="ic" viewBox="0 0 48 48" aria-hidden="true">${b}</svg>`;
  }

  // ---------- construction ----------
  function construction() {
    const sc = 3.7, ox = 96, oy = 24;
    const W = EW * sc + ox + 250, H = CAP * sc + oy + 80;
    let grid = '';
    for (let x = 0; x <= EW; x += 8) grid += `<line x1="${x}" y1="-4" x2="${x}" y2="104"/>`;
    for (let y = 0; y <= 100; y += 4) if (y % 8 === 0 || y === 100 || y === 50) grid += `<line x1="-4" y1="${y}" x2="${EW + 4}" y2="${y}"/>`;
    const cl = polyD(armPts(ARM, 16, ARM.end));
    const lab = (x, y, t, a = 'start') => `<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
    const sg = `stroke="${C.signal}" stroke-width=".4"`;
    return `<svg viewBox="0 0 ${W} ${H}" class="constr" aria-hidden="true">
      <g transform="translate(${ox} ${oy}) scale(${sc})">
        <g stroke="#C9CCCF" stroke-width="0.2" fill="none">${grid}</g>
        <path fill="${C.signal}" d="${eArm()}"/>
        <path fill="${C.ink}" d="${eFrame()}"/>
        <path d="${cl}" fill="none" stroke="#fff" stroke-width=".5" stroke-dasharray="1.6 1.2"/>
        <g fill="none" stroke="${C.signal}" stroke-width=".45" stroke-dasharray="1 .8"><circle cx="22" cy="22" r="6"/><circle cx="22" cy="78" r="6"/><line x1="16" y1="42" x2="26" y2="42"/><line x1="26" y1="40" x2="26" y2="60"/></g>
        <g ${sg}>
          <line x1="16" y1="112" x2="104" y2="112"/><line x1="16" y1="110" x2="16" y2="114"/><line x1="104" y1="110" x2="104" y2="114"/>
          <line x1="16" y1="-8" x2="${EW}" y2="-8"/><line x1="16" y1="-10" x2="16" y2="-6"/><line x1="${EW}" y1="-10" x2="${EW}" y2="-6"/>
          <line x1="-8" y1="0" x2="-8" y2="16"/><line x1="-10" y1="0" x2="-6" y2="0"/><line x1="-10" y1="16" x2="-6" y2="16"/>
          <line x1="104" y1="50" x2="${EW + 10}" y2="50"/>
        </g>
      </g>
      <g class="lbl">
        ${lab(ox + 60 * sc, oy + 121 * sc, 'ramię 88 = 100 % belki, fala 18, belki 16', 'middle')}
        ${lab(ox + 60 * sc, oy - 11 * sc + 4, 'belka 88', 'middle')}
        ${lab(ox - 12 * sc, oy + 10 * sc, 's = 16', 'end')}
        ${lab(ox + (EW + 12) * sc, oy + 51 * sc, 'płaski koniec na osi')}
        ${lab(ox + (EW + 12) * sc, oy + 6 * sc, 'rogi proste, wewn. r 6')}
        ${lab(ox + (EW + 12) * sc, oy + 96 * sc, 'siatka 8 × 8')}
      </g></svg>`;
  }

  // 4 candidates for the middle arm, each with the largest clean amplitude
  function variants() {
    const vs = [
      { k: 'A', t: 'Czysty okres, ścięty koniec (r01)', a: { x0: 16, x1: EW, end: EW, cy: 50, A: 14, kind: 'pure' } },
      { k: 'B', t: 'Pół okresu, łuk (wersja poniżej 32 px)', a: HUMP },
      { k: 'C', t: 'Prosty odcinek, jeden okres w oknie, do końca belek', a: ARM, pick: true },
      { k: 'D', t: 'Półtora okresu w oknie', a: { x0: 26, x1: EW, end: EW, cy: 50, n: 1.5, kind: 'win', sw: 18 } },
    ];
    vs[3].a.A = fitA(vs[3].a, 9.05);
    return vs.map((v) => {
      const sv = `<svg viewBox="-12 -12 128 124" aria-hidden="true"><path fill="${C.signal}" d="${eArm(0, 0, v.a)}"/><path fill="${C.ink}" d="${eFrame()}"/></svg>`;
      const sm = `<svg viewBox="0 0 ${EW} 100" aria-hidden="true" class="vsm"><path fill="${C.ink}" d="${eArm(0, 0, v.a)}${eFrame()}"/></svg>`;
      return `<div class="var${v.pick ? ' pick' : ''}">${sv}<div class="vrow">${sm}${sm.replace('class="vsm"', 'class="vsm s2"')}</div><p><b>${v.k}</b> ${v.t}${v.pick ? '<br><span>wybrany: najszybciej czyta się jako E</span>' : ''}</p></div>`;
    }).join('');
  }

  function wordConstruction() {
    const sc = 1.15, W = LW * sc + 170, H = LH * sc + 30;
    const guides = [[WM_TOP, 'l, h: +5 %'], [0, 'wersaliki 100'], [20, 'x 80'], [100, 'linia bazowa']];
    return `<svg viewBox="0 0 ${W} ${H}" class="wconstr" aria-hidden="true"><g transform="translate(10 ${15 - WM_TOP * sc}) scale(${sc})">
      ${guides.map(([y]) => `<line x1="-6" x2="${LW + 8}" y1="${y}" y2="${y}" stroke="${C.signal}" stroke-width=".6"/>`).join('')}
      <path fill="${C.signal}" d="${WM.e.wave}"/><path fill="${C.ink}" d="${WM.e.frame}${WM.rest}"/>
      </g><g class="lbl">${guides.map(([y, t], i) => `<text x="${10 + (LW + 14) * sc}" y="${15 + (y - WM_TOP) * sc + [-4, 14, 12, 5][i]}">${t}</text>`).join('')}</g></svg>`;
  }

  // ---------- storyboard ----------
  function frame(kind) {
    const W = 260, H = 170, sc = 1.05, ox = (W - EW * sc) / 2, oy = (H - 100 * sc) / 2;
    const E = eFrame();
    let body = '';
    if (kind === 1) body = `<path d="M-60 50H170" stroke="${C.signal}" stroke-width="16" fill="none"/>`;
    if (kind === 2) body = `<path d="${waveD({ x0: -64, lambda: 80, cy: 50, A: 12, xa: -60, xb: 170 }, 200)}" stroke="${C.signal}" stroke-width="16" fill="none"/>`;
    if (kind === 3) body = `<path d="${eArm(0, 0, { ...ARM, A: ARM.A * 1.3 })}" fill="${C.signal}"/><path d="${E}" fill="${C.white}" opacity=".3"/><path d="${E}" fill="none" stroke="${C.white}" stroke-width="1.2"/>`;
    if (kind === 4) body = `<path d="${eArm(0, 0, { ...ARM, A: ARM.A * 1.45 })}" fill="${C.signal}"/><path d="${E}" fill="${C.white}"/><circle cx="66" cy="80" r="3.5" fill="${C.white}"/><path d="M66 80l9 9" stroke="${C.white}" stroke-width="2"/>`;
    if (kind === 5) body = `<g transform="translate(36 22) scale(.36)"><path d="${eArm()}" fill="${C.signal}"/><path d="${E}" fill="${C.white}"/></g><path d="${waveD({ x0: -40, lambda: 220, cy: 116, A: 10, xa: -70, xb: 180 }, 200)}" stroke="${C.signal}" stroke-width="12" fill="none"/><path d="${polyD(sinePts({ x0: -40, lambda: 220, cy: 116, A: 10, xa: -70, xb: 180 }, 200))}L180 150L-70 150Z" fill="${C.paper}"/>`;
    return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><rect width="${W}" height="${H}" fill="${C.ink}"/><g transform="translate(${ox} ${oy}) scale(${sc})">${body}</g></svg>`;
  }

  // ---------- mockups ----------
  const vanBody = 'M44 60H520Q546 60 560 82L626 178Q700 190 716 214Q730 236 730 262V286Q730 300 716 300H44Q30 300 30 286V74Q30 60 44 60Z';
  const van = `<svg viewBox="0 0 760 340" aria-hidden="true">
    <ellipse cx="380" cy="318" rx="350" ry="10" fill="#00000014"/>
    <path d="${vanBody}" fill="#FFFFFF" stroke="#C5C8CB" stroke-width="2"/>
    <path d="M534 86L592 176H534Z" fill="#2B2F33"/>
    <clipPath id="vanclip"><path d="${vanBody}"/></clipPath>
    <path clip-path="url(#vanclip)" d="${waveD({ x0: 30, lambda: 700, cy: 254, A: 10, xa: 20, xb: 740 }, 200)}" stroke="${C.signal}" stroke-width="16" fill="none"/>
    <line x1="470" y1="70" x2="470" y2="236" stroke="#D5D8DA" stroke-width="2"/>
    <g transform="translate(70 88)">${sized(LOGO_LIGHT, 320, (320 * LH) / LW)}</g>
    <text x="72" y="194" class="van-t">Instalacje elektryczne · Wrocław i okolice</text>
    <text x="72" y="220" class="van-p">tel. [do uzupełnienia]</text>
    <circle cx="160" cy="298" r="40" fill="#1B1D1F"/><circle cx="160" cy="298" r="16" fill="#8B9096"/>
    <circle cx="610" cy="298" r="40" fill="#1B1D1F"/><circle cx="610" cy="298" r="16" fill="#8B9096"/>
    <rect x="700" y="246" width="26" height="12" rx="3" fill="${C.signal}"/></svg>`;
  const tee = `<svg viewBox="0 0 320 340" aria-hidden="true">
    <path d="M110 20Q160 46 210 20L292 56L268 122L238 110V320H82V110L52 122L28 56Z" fill="#141516"/>
    <path d="M110 20Q160 46 210 20" fill="none" stroke="#2A2D30" stroke-width="6"/>
    <g transform="translate(112 96)">${sized(LOGO_DARK, 96, (96 * LH) / LW)}</g></svg>`;
  const teeBack = `<svg viewBox="0 0 320 340" aria-hidden="true">
    <path d="M110 20Q160 34 210 20L292 56L268 122L238 110V320H82V110L52 122L28 56Z" fill="#141516"/>
    <g transform="translate(110 90)">${sized(SYM_DARK, 100, 100)}</g>
    <text x="160" y="240" text-anchor="middle" class="tee-t">230 V · 50 Hz</text></svg>`;
  const doorSticker = `<svg viewBox="0 0 300 380" aria-hidden="true">
    <rect x="10" y="10" width="280" height="360" rx="10" fill="#D5D7D8" stroke="#B9BCBF" stroke-width="2"/>
    <rect x="26" y="26" width="248" height="328" rx="6" fill="none" stroke="#C3C6C9" stroke-width="2"/>
    <rect x="252" y="170" width="14" height="40" rx="7" fill="#9A9EA2"/>
    <g fill="#BFC2C5">${[0, 1, 2, 3, 4].map((i) => `<rect x="60" y="${300 + i * 9}" width="120" height="4" rx="2"/>`).join('')}</g>
    <rect x="52" y="60" width="180" height="190" rx="6" fill="${C.ink}"/>
    <g transform="translate(70 78)">${sized(LOGO_DARK, 140, (140 * LH) / LW)}</g>
    <text x="70" y="140" class="st-t">Wykonanie instalacji</text>
    <text x="70" y="162" class="st-s">tel. [do uzupełnienia]</text>
    <text x="70" y="192" class="st-s">Data montażu: ________</text>
    <text x="70" y="214" class="st-s">Pomiary: [do uzupełnienia]</text>
    <rect x="52" y="234" width="180" height="16" fill="${C.signal}"/></svg>`;
  const ig = `<svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="78" fill="${C.ink}"/>
    <g transform="translate(24 24)">${sized(SYM_DARK, 112, 112)}</g></svg>`;

  const tabMock = (tab, bar, txt) => `<div class="tabbar" style="background:${bar}"><div class="tab" style="background:${tab};color:${txt}">${sized(FAV_L, 16, 16)}<span>ElTech · elektryk Wrocław</span><i>×</i></div><div class="tab ghost" style="color:${txt}">${sized(FAV_L, 16, 16)}<span>Usługi · ElTech</span></div></div>`;
  const ladder = [[112, ET_L, ET_D], [64, ET_L, ET_D], [48, SMALL_L, SMALL_D], [32, SMALL_L, SMALL_D], [24, FAV_L, FAV_D], [16, FAV_L, FAV_D]];
  const ladderRow = (bg, i) => `<div class="lad" style="background:${bg}">${ladder.map(([s, l, d]) => `<div><span style="width:${s}px;height:${s}px">${sized(i ? d : l, s, s)}</span><em>${s}</em></div>`).join('')}</div>`;

  // ---------- board ----------
  const board = `<!doctype html><html lang="pl"><head><meta charset="utf-8"><title>ElTech · 50 Hz · brand board</title>
<link rel="stylesheet" href="../../shared/fonts.css"><link rel="stylesheet" href="fonts/saira.css">
<style>
:root{--ink:${C.ink};--paper:${C.paper};--signal:${C.signal};--graphite:${C.graphite};--grey:${C.grey};--line:${C.line}}
*{box-sizing:border-box;margin:0}
body{width:1600px;background:var(--paper);color:var(--ink);font-family:Inter,sans-serif;font-size:17px;line-height:1.5}
h2{font-family:Saira;font-stretch:125%;font-weight:700;font-size:34px;letter-spacing:-.02em;line-height:1.1;margin-bottom:28px}
.sec{padding:56px 96px}
.top{background:var(--ink);color:#fff;padding:64px 96px 0;display:grid;grid-template-columns:1fr 460px;gap:80px;align-items:center}
.top .big{max-width:780px}.top .big svg{width:100%;height:auto;display:block}
.top .dir{font-family:Saira;font-stretch:125%;font-weight:800;font-size:72px;letter-spacing:-.04em;line-height:.9;color:var(--signal)}
.top p{color:#C4C8CC;font-size:18px;margin-top:16px}
.top .edge{grid-column:1/-1;margin:36px -96px 0;width:1600px;height:80px;display:block}
.two{display:grid;grid-template-columns:560px 1fr;gap:64px;align-items:start}
.constr,.wconstr{width:100%;height:auto;display:block}
.lbl text{font:500 14px Inter;fill:#4A4F54}
.note{color:#4A4F54;font-size:15px;margin-top:12px;max-width:640px}
.formula{font-family:Saira;font-stretch:125%;font-weight:500;font-size:16px;margin-top:8px}
.vars{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:4px}
.var{background:#fff;border:1px solid var(--line);border-radius:12px;padding:16px}
.var.pick{border:2px solid var(--signal)}
.var > svg{width:100%;height:auto;display:block}
.vrow{display:flex;gap:10px;align-items:end;margin-top:8px}.vsm{width:30px;height:auto}.vsm.s2{width:16px}
.var p{font-size:13.5px;line-height:1.35;margin-top:10px}.var b{font-family:Saira;font-stretch:125%;margin-right:4px}.var span{color:#B8360F;font-weight:600}
.lads{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:28px}
.lad{border-radius:12px;padding:22px 24px;display:flex;gap:22px;align-items:end;border:1px solid var(--line)}
.lad div{display:flex;flex-direction:column;align-items:center;gap:8px}
.lad span{display:block}.lad svg{display:block}
.tabs{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px}
.tabbar{border-radius:10px 10px 0 0;padding:8px 8px 0;display:flex;gap:4px}
.tab{display:flex;align-items:center;gap:8px;height:34px;padding:0 12px;border-radius:8px 8px 0 0;font:400 12.5px Inter;width:240px}
.tab.ghost{opacity:.75}.tab svg{flex:none}.tab span{flex:1}.tab i{font-style:normal;opacity:.6}
.lad em{font-style:normal;font-size:12px;color:#8B9096}
.pt{display:grid;grid-template-columns:1fr 1fr;gap:72px}
.pal{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.sw{border-radius:10px;overflow:hidden;background:#fff;border:1px solid var(--line);display:flex;min-height:96px}
.sw i{display:block;width:56px;flex:none}
.sw div{padding:12px 14px;font-size:13.5px;line-height:1.35}
.sw b{display:block;font-family:Saira;font-stretch:125%;font-weight:600;font-size:14px;margin-bottom:4px}
.ratio{display:flex;height:22px;border-radius:6px;overflow:hidden;margin-top:18px}
.disp{font-family:Saira;font-stretch:125%;font-weight:700;font-size:52px;letter-spacing:-.03em;line-height:1.02}
.disp2{font-family:Saira;font-stretch:125%;font-weight:500;font-size:28px;letter-spacing:-.01em;margin-top:18px}
.txt{margin-top:24px}.txt p{font-size:18px;line-height:1.6;max-width:640px}
.meta{color:#5B6066;font-size:14px;margin-top:12px}
.mk{display:grid;grid-template-columns:repeat(12,1fr);gap:24px}
.card{background:#fff;border-radius:14px;padding:20px;border:1px solid var(--line);display:flex;flex-direction:column;justify-content:center;align-items:center;gap:14px}
.card svg{max-width:100%;height:auto;display:block}
.card .cap{font-size:14px;color:#5B6066;align-self:flex-start}
.c-van{grid-column:span 6}.c-bc{grid-column:span 6}.c-tee{grid-column:span 5}.c-door{grid-column:span 4}.c-ig{grid-column:span 3}
.c-door svg{height:240px;width:auto}.c-tee .tees{max-width:440px}
.tees{display:flex;gap:6px;width:100%}.tees svg{width:50%}
.van-t{font:600 22px Inter;fill:${C.ink}}.van-p{font:500 18px Inter;fill:#4A4F54}
.tee-t{font:700 15px Saira;font-stretch:125%;fill:#fff;letter-spacing:.02em}
.st-t{font:600 15px Inter;fill:#fff}.st-s{font:400 12.5px Inter;fill:#C4C8CC}
.bc{width:100%;display:grid;grid-template-columns:1fr 1fr;gap:16px}
.bcard{aspect-ratio:85/55;border-radius:8px;padding:18px;position:relative;overflow:hidden;box-shadow:0 1px 0 #0001,0 8px 24px #0c0d0e14}
.bcard.f{background:var(--ink);display:flex;align-items:center;justify-content:center}.bcard.f svg{width:62%}
.bcard.b{background:#fff;border:1px solid var(--line);font-size:12px;line-height:1.45}
.bcard.b .n{font-family:Saira;font-stretch:125%;font-weight:600;font-size:13px;margin-bottom:4px}
.bcard.b .bl{position:absolute;right:14px;top:14px;width:48px}
.bcard.b .bot{position:absolute;left:18px;bottom:14px;color:#4A4F54}
.igwrap{display:flex;flex-direction:column;align-items:center;gap:12px}.igwrap svg{width:150px}
.igname{font-weight:600;font-size:15px}.igsub{font-size:13px;color:#5B6066;text-align:center}
.dd{display:grid;grid-template-columns:repeat(6,1fr);gap:20px}
.dd .t{overflow:hidden;border-radius:12px;height:110px;display:flex;align-items:center;justify-content:center;padding:22px}
.dd .t svg{width:100%;height:auto}
.dd p{font-size:14.5px;margin-top:10px;line-height:1.4}
.dd .ok b{color:#13753A}.dd .no b{color:#C2261A}
.story{background:var(--ink);color:#fff;padding-bottom:48px}.story h2{color:#fff}
.frames{display:grid;grid-template-columns:repeat(5,1fr);gap:18px}
.frames svg{width:100%;height:auto;display:block;border-radius:8px;border:1px solid #2A2D30}
.frames b{display:block;font-family:Saira;font-stretch:125%;font-weight:600;font-size:14px;margin:14px 0 4px}
.frames span{font-size:14px;color:#AEB3B8;line-height:1.45;display:block}
.foot{display:flex;justify-content:space-between;align-items:center;padding:36px 96px;background:var(--ink);color:#8B9096;font-size:14px;border-top:1px solid #222}
.foot svg{height:24px;width:auto}
</style></head><body>

<section class="top">
  <div class="big">${strip(LOGO_DARK)}</div>
  <div>
    <div class="dir">50 Hz</div>
    <p>Prąd w gniazdku to sinusoida: 230 V, pięćdziesiąt razy na sekundę. W ElTech środkowe ramię litery E jest jednym takim okresem, bo dokładnie to dostarczam – równy, czysty przebieg w każdym punkcie domu.</p>
    <p>Charakter z techno, które gra na budowie. Porządek z dobrze złożonej rozdzielnicy.</p>
  </div>
  ${edge(C.ink, C.paper, C.signal, 1, 24)}
</section>

<section class="sec">
  <h2>Konstrukcja</h2>
  <div class="two">
    <div>${construction()}
      <p class="formula">y = 50 − 14,5 · sin(πu) · sin(2πu)</p>
      <p class="note">u = (x − 26) / 78. Ramię wychodzi z trzonka prostym odcinkiem (16 → 26), potem jeden pełny okres sinusa w łagodnym oknie i ląduje płasko na osi dokładnie na końcu belek. Fala ma grubość 18 przy belkach 16: pomarańcz jest optycznie jaśniejszy, więc dostaje +2, żeby ważył tyle co czerń. Najmniejszy promień krzywizny osi 9,1, więcej niż pół fali: żadnych załamań. Poniżej 32 px fala upraszcza się do jednego łuku (wariant B).</p>
    </div>
    <div>
      <div class="vars">${variants()}</div>
      <div style="margin-top:30px">${wordConstruction()}</div>
      <p class="note">Jeden system: narożniki zewnętrzne proste, zakręty wewnętrzne r 6, połączenia i końcówki ucięte. Małe l i h wychodzą 5 % ponad wersaliki, stopka l chowa się pod belkę T. e ma otwarte oczko 20 (więcej niż kreska), poprzeczkę 14 i dolną kreskę zakończoną płaskim ogonkiem sinusa, więc nie myli się z c.</p>
    </div>
  </div>
  <div class="lads">${ladderRow(C.paper, 0)}${ladderRow(C.ink, 1)}</div>
  <div class="tabs">${tabMock("#FFFFFF", "#DEE1E3", C.ink)}${tabMock("#35363A", "#202124", "#E8EAED")}</div>
  <p class="note" style="max-width:none">Drabinka na #F3F4F4 i #0C0D0E. Od 64 px pełny znak, 32 – 48 px wzorzec na siatce 32 (belki 6, fala 7 do końca belek), 16 – 24 px osobny znak na siatce 16: zawsze na czarnym zaokrąglonym kaflu, biała E (belki 3 px) i jeden pomarańczowy łuk 3 px. Obok: favicon w karcie przeglądarki, 16 px na bieli.</p>
</section>

<section class="sec pt" style="padding-top:16px"><div>
  <h2>Kolory</h2>
  <div class="pal">
    <div class="sw"><i style="background:${C.ink}"></i><div><b>Czerń sieci</b>${C.ink}<br>tło marki, tekst</div></div>
    <div class="sw"><i style="background:#fff;border-right:1px solid var(--line)"></i><div><b>Biel</b>#FFFFFF<br>tekst na ciemnym, karty</div></div>
    <div class="sw"><i style="background:${C.signal}"></i><div><b>Sygnał</b>${C.signal}<br>fala, przyciski, jeden akcent na widok</div></div>
    <div class="sw"><i style="background:${C.paper}"></i><div><b>Jasny szary</b>${C.paper}<br>tło sekcji jasnych</div></div>
    <div class="sw"><i style="background:${C.grey}"></i><div><b>Szary kabla</b>${C.grey}<br>powierzchnia: zdjęcia, karty (tekst czarny)</div></div>
    <div class="sw"><i style="background:${C.graphite}"></i><div><b>Grafit</b>${C.graphite}<br>ramki i karty na czerni</div></div>
  </div>
  <div class="ratio"><i style="flex:50;background:${C.ink}"></i><i style="flex:28;background:${C.paper}"></i><i style="flex:12;background:#fff"></i><i style="flex:4;background:${C.graphite}"></i><i style="flex:8;background:${C.grey}"></i><i style="flex:5;background:${C.signal}"></i></div>
  <p class="meta">Czerń, biel i jeden sygnał, szary kabla jako druga powierzchnia (miejsca na zdjęcia, karty).  Tekst na sygnale zawsze czarny (kontrast 6,9 : 1). Bez gradientów, poświat i neonów.</p>
</div><div>
  <h2>Typografia</h2>
  <div class="disp">Gniazdko, łącznik.</div>
  <div class="disp2">ąćęłńóśźż ĄĆĘŁŃÓŚŹŻ 230 V 50 Hz</div>
  <p class="meta">Saira, szerokość 125 %, 700 / 500. Kwadratowa jak znak: proste boki, zaokrąglone wnętrza. Nagłówki, liczby, krótkie hasła.</p>
  <div class="txt"><p>Przyjeżdżam, oglądam, mówię wprost, ile to potrwa i ile kosztuje. Przewody idą tam, gdzie mają iść, obwody w rozdzielnicy są opisane, a po robocie zostaje czysto.</p>
  <p class="meta">Inter 400 / 600, 17 – 19 px, interlinia 1,6. Opisy, oferty, formularze.</p></div>
</div></section>

<section class="sec" style="padding-top:16px">
  <h2>W użyciu</h2>
  <div class="mk">
    <div class="card c-van">${van}<span class="cap">Bus: biały, gruba fala wzdłuż progu. Logo duże, telefon czytelny z daleka.</span></div>
    <div class="card c-bc"><div class="bc">
      <div class="bcard f">${strip(LOGO_DARK)}</div>
      <div class="bcard b"><div class="bl">${strip(SYM_LIGHT)}</div><div class="n">[imię i nazwisko]</div>Elektryk · ElTech<br>tel. [do uzupełnienia]<br>[e-mail do uzupełnienia]<div class="bot">Wrocław i okolice</div></div>
    </div><span class="cap">Wizytówka 85 × 55 mm.</span></div>
    <div class="card c-tee"><div class="tees">${tee}${teeBack}</div><span class="cap">Koszulka robocza: przód logo, plecy znak.</span></div>
    <div class="card c-door">${doorSticker}<span class="cap">Naklejka na drzwiczkach rozdzielnicy.</span></div>
    <div class="card c-ig"><div class="igwrap">${ig}<div class="igname">eltech.wroclaw</div><div class="igsub">[nazwa profilu do uzupełnienia]</div></div><span class="cap">Avatar: znak na czerni.</span></div>
  </div>
</section>

<section class="sec" style="padding-top:16px">
  <h2>Tak i nie</h2>
  <div class="dd">
    <div class="ok"><div class="t" style="background:#fff;border:1px solid var(--line)">${strip(LOGO_LIGHT)}</div><p><b>Tak.</b> Czerń i sygnał na jasnym.</p></div>
    <div class="ok"><div class="t" style="background:${C.ink}">${strip(LOGO_DARK)}</div><p><b>Tak.</b> Biel i sygnał na czerni.</p></div>
    <div class="ok"><div class="t" style="background:${C.signal}">${strip(LOGO_MONO)}</div><p><b>Tak.</b> Jeden kolor, ten sam kontur.</p></div>
    <div class="no"><div class="t" style="background:#fff;border:1px solid var(--line)">${strip(LOGO_LIGHT).replace('<svg ', '<svg style="transform:scaleX(1.35) skewX(-12deg)" ')}</div><p><b>Nie.</b> Rozciąganie i pochylanie.</p></div>
    <div class="no"><div class="t" style="background:${C.ink}">${strip(lockup(C.signal, C.white))}</div><p><b>Nie.</b> Zamiana kolorów: sygnał to tylko fala.</p></div>
    <div class="no"><div class="t" style="background:${C.ink}">${strip(LOGO_DARK).replace('<svg ', '<svg style="filter:drop-shadow(0 0 10px #FF4B1F) drop-shadow(0 0 22px #FF4B1F)" ')}</div><p><b>Nie.</b> Poświata, neon, gradient.</p></div>
  </div>
</section>

<section class="sec story">
  <h2>Animacja three.js: scenariusz</h2>
  <div class="frames">
    <div>${frame(1)}<b>0,0 – 0,6 s · Zero</b><span>Gruba linia na osi. Instalacja bez napięcia.</span></div>
    <div>${frame(2)}<b>0,6 – 1,6 s · Napięcie</b><span>Amplituda rośnie do pełnego sinusa, fala płynie w lewo.</span></div>
    <div>${frame(3)}<b>1,6 – 2,6 s · Litera</b><span>Fala zwija się do jednego okresu, trzonek i belki E wysuwają się z głębi.</span></div>
    <div>${frame(4)}<b>Spoczynek · 0,5 Hz</b><span>Fala lekko oddycha. Kursor szarpie ją jak strunę, potem wraca do kształtu logo.</span></div>
    <div>${frame(5)}<b>Scroll</b><span>Znak maleje do nagłówka, fala rozciąga się na całą szerokość i staje się krawędzią sekcji.</span></div>
  </div>
</section>
<div class="foot"><span>ElTech · kierunek D „50 Hz” · runda r03</span>${strip(LOGO_SMALL_D)}</div>
</body></html>`;
  fs.writeFileSync(path.join(OUT, 'board.html'), nbsp(board));

  // ---------- homepage ----------
  const hero = `<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ElTech · elektryk Wrocław i okolice</title>
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="../../shared/fonts.css"><link rel="stylesheet" href="fonts/saira.css">
<style>
:root{--ink:${C.ink};--paper:${C.paper};--signal:${C.signal};--grey:${C.grey};--line:${C.line};--pad:72px}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--paper);color:var(--ink);font-family:Inter,sans-serif;font-size:17px;line-height:1.55;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
.ico{width:20px;height:20px;flex:none}
.wrap{max-width:1440px;margin:0 auto;padding:0 var(--pad)}
.btn{display:inline-flex;align-items:center;gap:10px;height:56px;padding:0 26px;border-radius:8px;font-weight:600;font-size:16px;white-space:nowrap}
.btn-s{background:var(--signal);color:var(--ink)}
.btn-o{border:2px solid #fff;color:#fff}
.btn-k{background:var(--ink);color:#fff}
.dark{background:var(--ink);color:#fff}
header .wrap{display:flex;align-items:center;justify-content:space-between;height:92px}
header .logo svg{height:32px;width:auto;display:block}
.lg-s{display:none}
nav{display:flex;gap:34px;font-weight:500;font-size:15.5px;color:#D6D9DC}
header .btn{height:46px;font-size:15px;padding:0 18px}
.hd-r{display:flex;gap:10px;align-items:center}
.menu{display:none}.only-m{display:none}
.hero .wrap{display:grid;grid-template-columns:1fr 500px;gap:64px;align-items:start;padding-top:44px;padding-bottom:28px}
h1{font-family:Saira;font-stretch:125%;font-weight:700;font-size:70px;line-height:1.02;letter-spacing:-.02em}
h1 span{color:var(--signal)}
.lead{font-size:20px;line-height:1.55;color:#C4C8CC;max-width:610px;margin-top:26px}
.ctas{display:flex;gap:14px;margin-top:34px;flex-wrap:wrap;align-items:center}
.tel{display:flex;align-items:center;gap:14px;margin-top:30px}
.tel .ico{width:26px;height:26px;color:var(--signal)}
.tel b{display:block;font-size:24px;font-weight:600;letter-spacing:-.01em;color:#fff}
.tel small{display:block;font-size:14px;color:#9EA3A8}
.side{display:flex;flex-direction:column;gap:26px;padding-top:8px}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:center}
.mark svg{width:100%;height:auto;display:block}
.photo-ph{aspect-ratio:1;border-radius:14px;background:${C.grey};color:${C.ink};display:flex;flex-direction:column;gap:10px;align-items:center;justify-content:center;text-align:center;font-size:14px;font-weight:500;line-height:1.35}
.photo-ph .cam{width:34px;height:34px}
.who{border-top:1px solid #2A2D30;padding-top:20px}
.who .nm{font-weight:600;font-size:19px;color:#fff}
.facts{list-style:none;display:grid;grid-template-columns:repeat(3,auto);justify-content:start;gap:28px;margin-top:12px}
.facts li{font-size:15.5px;color:#D6D9DC;line-height:1.35}
.facts b{display:block;font-family:Saira;font-stretch:125%;font-weight:700;font-size:19px;color:#fff}
.edge{display:block;width:100%;height:110px}
h2{font-family:Saira;font-stretch:125%;font-weight:700;font-size:46px;line-height:1.08;letter-spacing:-.015em}
.sec{padding:84px 0}.sec.first{padding-top:48px}
.sec-h{display:flex;justify-content:space-between;align-items:end;gap:40px;margin-bottom:44px}
.sec-h p{max-width:460px;color:#4A4F54}
.svc{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.svc article{background:#fff;border-radius:14px;padding:30px 28px 32px;border:1px solid var(--line)}
.svc h3{font-family:Saira;font-stretch:125%;font-weight:600;font-size:20px;letter-spacing:-.015em;line-height:1.2;margin:22px 0 12px}
.svc p{color:#3E4348;font-size:16px}
.svc .ic{width:44px;height:44px}
.extra{margin-top:22px;color:#5B6066;font-size:15px}
.split{display:grid;grid-template-columns:1fr 1fr}
.split > div{padding:80px var(--pad)}
.split .home{background:#fff}
.split ul{list-style:none;margin-top:30px;display:grid;gap:16px}
.split li{display:flex;gap:14px;font-size:17px}
.split li svg{flex:none;width:26px;height:18px;margin-top:4px}
.split .dev li{color:#D6D9DC}
.split h2{font-size:40px}
.split .sub{margin-top:16px;color:#4A4F54;max-width:520px}
.split .dev .sub{color:#AEB3B8}
.split .btn{margin-top:36px}
.steps{display:grid;grid-template-columns:repeat(4,1fr);gap:28px}
.steps svg{width:80px;height:48px;display:block}
.steps h3{font-family:Saira;font-stretch:125%;font-weight:600;font-size:19px;margin:18px 0 8px;letter-spacing:-.01em}
.steps p{color:#3E4348;font-size:16px}
.photos{margin-top:56px;display:grid;grid-template-columns:2fr 1fr 1fr;gap:20px}
.photos div{aspect-ratio:16/10;border-radius:14px;display:flex;align-items:center;justify-content:center;color:${C.ink};font-size:15px;font-weight:500;background:${C.grey}}
.photos div:first-child{aspect-ratio:auto}
.about{background:#fff}
.about .wrap{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center}
.about p{font-size:18px;color:#3E4348;margin-top:18px;max-width:600px}
.about .egg{display:inline-flex;align-items:center;gap:10px;margin-top:26px;font-size:15px;font-weight:500;color:#3E4348;border-bottom:2px solid var(--signal);padding-bottom:2px}
.about .egg svg{width:22px;height:14px}
.about .ph{aspect-ratio:16/10;max-height:320px;border-radius:14px;display:flex;flex-direction:column;gap:8px;align-items:center;justify-content:center;color:${C.ink};font-size:15px;font-weight:500;background:${C.grey}}
.about .ph .cam{width:34px;height:34px}
.contact{background:var(--signal);color:var(--ink)}
.contact .wrap{display:grid;grid-template-columns:1fr auto;gap:40px;align-items:center;padding-top:64px;padding-bottom:64px}
.contact h2{font-size:44px}
.contact p{margin-top:12px;font-size:18px;max-width:620px}
.contact .side2{display:flex;flex-direction:column;gap:12px;align-items:stretch}
.contact .btn{justify-content:center}
footer{background:var(--ink);color:#8B9096;font-size:14px}
footer .wrap{display:flex;justify-content:space-between;align-items:center;gap:24px;padding-top:36px;padding-bottom:36px;flex-wrap:wrap}
footer .wrap > svg{height:24px;width:auto;display:block}

@media (max-width:1180px){
  :root{--pad:40px}
  nav{gap:22px}
  .hero .wrap{grid-template-columns:1fr 380px;gap:48px}
  h1{font-size:58px}
  .svc{grid-template-columns:1fr 1fr}
}
@media (max-width:900px){
  nav,.hide-m{display:none}
  .only-m{display:inline}
  .menu{display:inline-flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:8px;border:1.5px solid #3A3E42;background:none}
  .menu i{display:block;width:16px;height:2px;background:#fff;box-shadow:0 -5px #fff,0 5px #fff}
  .hero .wrap{grid-template-columns:1fr}
  .side{max-width:520px}
  .split,.about .wrap{grid-template-columns:1fr}
  .about .wrap{gap:32px}
  .steps{grid-template-columns:1fr 1fr}
  .contact .wrap{grid-template-columns:1fr}
}
@media (max-width:560px){
  :root{--pad:20px}
  body{font-size:16px}
  header .wrap{height:72px}
  header .logo svg{height:24px}
  .lg-l{display:none}.lg-s{display:block}
  header .btn{height:44px;padding:0 14px}
  .hero .wrap{padding-top:28px;gap:32px}
  h1{font-size:35px;line-height:1.1}
  .lead{font-size:17px;margin-top:18px}
  .ctas{flex-direction:column;align-items:stretch;margin-top:26px}
  .ctas .btn{justify-content:center}
  .tel{margin-top:24px}
  .tel b{font-size:20px}
  .edge{height:64px}
  h2,.split h2{font-size:30px}
  .sec{padding:56px 0}
  .sec-h{flex-direction:column;align-items:flex-start;gap:14px;margin-bottom:28px}
  .svc{grid-template-columns:1fr;gap:14px}
  .svc article{padding:24px 22px}
  .split > div{padding:56px var(--pad)}
  .steps{grid-template-columns:1fr;gap:24px}
  .photos{grid-template-columns:1fr 1fr}
  .photos div:first-child{grid-column:1/-1;aspect-ratio:16/10}
  .about .wrap{padding-top:56px;padding-bottom:56px}
  .contact h2{font-size:30px}
  .contact .btn{white-space:normal;height:auto;min-height:56px;padding:12px 18px}
}
</style></head><body>

<header class="dark"><div class="wrap">
  <a class="logo" href="#" aria-label="ElTech, strona główna"><span class="lg-l">${strip(LOGO_DARK)}</span><span class="lg-s">${strip(LOGO_SMALL_D)}</span></a>
  <nav><a href="#uslugi">Usługi</a><a href="#realizacje">Realizacje</a><a href="#deweloperzy">Dla deweloperów</a><a href="#o-mnie">O mnie</a><a href="#kontakt">Kontakt</a></nav>
  <div class="hd-r"><a class="btn btn-s" href="tel:">${phoneIcon()}<span class="hide-m">[telefon do uzupełnienia]</span><span class="only-m">Zadzwoń</span></a>
  <button class="menu" aria-label="Menu"><i></i></button></div>
</div></header>

<section class="hero dark"><div class="wrap">
  <div>
    <h1><span>230 V, 50 Hz.</span><br>Reszta to moja robota.</h1>
    <p class="lead">Instalacje elektryczne w domach jednorodzinnych i dla małych deweloperów, Wrocław i okolice. Kładę przewody, składam rozdzielnice, robię biały montaż i usuwam usterki. Od pierwszego kabla do odbioru.</p>
    <div class="ctas"><a class="btn btn-s" href="#kontakt">Wyceń instalację</a><a class="btn btn-o" href="#deweloperzy">Współpraca dla deweloperów</a></div>
    <a class="tel" href="tel:">${phoneIcon()}<span><b>[telefon do uzupełnienia]</b><small>Pon.–sob. [godziny do uzupełnienia] · oddzwaniam tego samego dnia</small></span></a>
  </div>
  <div class="side">
    <div class="pair">
      <div class="mark">${strip(ET_HERO)}</div>
      <div class="photo-ph">${camIcon}<span>zdjęcie: [imię]<br>przy rozdzielnicy</span></div>
    </div>
    <div class="who"><div class="nm">[Imię i nazwisko], elektryk</div>
      <ul class="facts"><li><b>SEP</b>uprawnienia [do uzupełnienia]</li><li><b>[lata] lat</b>w zawodzie</li><li><b>Wrocław</b>i okolice</li></ul></div>
  </div>
</div></section>
${edge(C.ink, C.paper, C.signal, 1, 26)}

<section class="sec first" id="uslugi"><div class="wrap">
  <div class="sec-h"><h2>Co robię</h2><p>Wszystko, co dzieje się z prądem od skrzynki do ostatniego gniazdka. Jedna osoba odpowiedzialna za całość.</p></div>
  <div class="svc">
    <article>${svcIcon('house')}<h3>Instalacje w domach</h3><p>Nowa instalacja w domu jednorodzinnym. Trasy przewodów zgodne z projektem, przed tynkami, bez niespodzianek później.</p></article>
    <article>${svcIcon('board')}<h3>Rozdzielnice</h3><p>Składam, podłączam i opisuję każdy obwód. Zabezpieczenia dobrane do instalacji, w środku porządek.</p></article>
    <article>${svcIcon('socket')}<h3>Biały montaż</h3><p>Gniazdka, łączniki, oświetlenie. Równo, w poziomie, sprawdzone. Na koniec sprzątam.</p></article>
    <article>${svcIcon('fault')}<h3>Usterki</h3><p>Coś wybija, coś nie działa. Przyjeżdżam, szukam przyczyny i naprawiam, a nie tylko podnoszę bezpiecznik.</p></article>
  </div>
  <p class="extra">Pomiary, fotowoltaika, ładowarki do aut, smart home: [do uzupełnienia].</p>
</div></section>

<section class="split" id="deweloperzy">
  <div class="home">
    <h2>Dla domów</h2>
    <p class="sub">Budujesz albo remontujesz. Chcesz wiedzieć, co się dzieje w ścianach i ile to kosztuje.</p>
    <ul><li>${tick}Przyjeżdżam, oglądam, wyceniam na piśmie.</li><li>${tick}Tłumaczę po ludzku, co i dlaczego.</li><li>${tick}Gniazdka tam, gdzie będą meble, a nie za nimi.</li><li>${tick}Po robocie zostaje czysto.</li></ul>
    <a class="btn btn-k" href="#kontakt">Umów oględziny</a>
  </div>
  <div class="dev dark">
    <h2>Dla deweloperów</h2>
    <p class="sub">Kilka domów albo segmentów naraz. Potrzebujesz kogoś, kto zrobi to samo dobrze w każdym lokalu i dotrzyma terminu.</p>
    <ul><li>${tick}Harmonogram ustalony na starcie, z etapami pod Twoją budowę.</li><li>${tick}Powtarzalny standard w każdym lokalu.</li><li>${tick}Jedna osoba do kontaktu, odbiera telefon.</li><li>${tick}Pomiary i dokumentacja do odbioru: [do uzupełnienia].</li></ul>
    <a class="btn btn-s" href="#kontakt">Zapytaj o współpracę</a>
  </div>
</section>

<section class="sec" id="realizacje"><div class="wrap">
  <div class="sec-h"><h2>Jak wygląda zlecenie</h2><p>Bez zgadywania. Na każdym etapie wiesz, co będzie dalej.</p></div>
  <div class="steps">
    <div>${stepIcon(0.25)}<h3>Telefon</h3><p>Dzwonisz albo piszesz. Mówisz, co trzeba zrobić i gdzie.</p></div>
    <div>${stepIcon(0.5)}<h3>Oględziny i wycena</h3><p>Przyjeżdżam, patrzę na projekt albo na miejsce. Dostajesz konkretną cenę i termin.</p></div>
    <div>${stepIcon(0.75)}<h3>Robota</h3><p>Przewody, rozdzielnica, biały montaż. Zgodnie z ustaleniami, bez dopisywania pozycji.</p></div>
    <div>${stepIcon(1)}<h3>Odbiór</h3><p>Sprawdzamy razem każdy obwód. Zostawiam opis rozdzielnicy i kontakt na przyszłość.</p></div>
  </div>
  <div class="photos"><div>zdjęcie z realizacji</div><div>zdjęcie z realizacji</div><div>zdjęcie z realizacji</div></div>
</div></section>

<section class="sec about" id="o-mnie"><div class="wrap">
  <div>
    <h2>O mnie</h2>
    <p>Jestem [imię], elektryk z okolic Wrocławia, w zawodzie od [do uzupełnienia] lat. Pracuję sam albo z [do uzupełnienia], więc wiem, co jest w każdej ścianie, którą zamykam.</p>
    <p>W domu czekają dwa stare psy, na budowie leci techno i remiksy popu. Prąd i muzyka to u mnie ta sama sinusoida.</p>
    <a class="egg" href="#">${tick}Na budowie leci: [playlista do uzupełnienia]</a>
  </div>
  <div class="ph">${camIcon}zdjęcie: [imię] z psami / w busie</div>
</div></section>

<section class="contact" id="kontakt"><div class="wrap">
  <div><h2>Masz budowę albo usterkę?</h2><p>Zadzwoń, najszybciej się dogadamy. Wrocław i okolice. Jeśli nie odbieram, to pewnie jestem w rozdzielnicy. Oddzwonię.</p></div>
  <div class="side2"><a class="btn btn-k" href="tel:">${phoneIcon()}[telefon do uzupełnienia]</a><a class="btn btn-k" href="mailto:">${mailIcon}[e-mail do uzupełnienia]</a></div>
</div></section>

<footer><div class="wrap">${strip(LOGO_SMALL_D)}<span>${pinIcon.replace('class="ico"', 'class="ico" style="width:16px;height:16px;vertical-align:-3px;margin-right:6px"')}ElTech · instalacje elektryczne · Wrocław i okolice</span><span>NIP [do uzupełnienia]</span><span>© 2026 ElTech</span></div></footer>
</body></html>`;
  fs.writeFileSync(path.join(OUT, 'hero.html'), nbsp(hero));
};
