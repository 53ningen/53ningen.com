// Mermaid の図(<pre class="mermaid">)を描く。図のあるページだけが読む。
// 色はサイトの CSS の変数から取り、明るい表示と暗い表示が切り替わったら描き直す。
// 広い図は、元の 7 割より小さくせず、横にスクロールさせる。
import mermaid from 'mermaid';

const MIN_SCALE = 0.7;
const blocks = [...document.querySelectorAll<HTMLElement>('pre.mermaid')];
for (const b of blocks) b.dataset.src = b.textContent ?? '';

const ctx = document.createElement('canvas').getContext('2d')!;
const hex = (v: string, fallback: string) => {
  ctx.fillStyle = fallback;
  if (v.trim()) ctx.fillStyle = v.trim();
  return String(ctx.fillStyle);
};

function colors() {
  const css = getComputedStyle(document.documentElement);
  const v = (n: string) => css.getPropertyValue(n);
  const fg = hex(v('--fg'), '#222222');
  const bg = hex(v('--bg'), '#ffffff');
  const panel = hex(v('--panel'), bg);
  const line = hex(v('--line'), '#cccccc');
  const sub = hex(v('--sub'), fg);
  const accent = hex(v('--accent'), '#1d5f9e');
  return {
    fontFamily: getComputedStyle(document.body).fontFamily,
    fontSize: '14px',
    background: bg,
    primaryColor: panel,
    primaryTextColor: fg,
    primaryBorderColor: line,
    secondaryColor: bg,
    tertiaryColor: bg,
    lineColor: accent,
    textColor: fg,
    mainBkg: panel,
    nodeBorder: sub,
    clusterBkg: bg,
    clusterBorder: sub,
    titleColor: fg,
    edgeLabelBackground: bg,
    actorBkg: panel,
    actorBorder: sub,
    actorTextColor: fg,
    signalColor: fg,
    signalTextColor: fg,
    noteBkgColor: panel,
    noteTextColor: fg,
    noteBorderColor: line,
  };
}

function fit() {
  for (const b of blocks) {
    const svg = b.querySelector('svg');
    const w = svg?.viewBox?.baseVal?.width;
    if (!svg || !w) continue;
    svg.dataset.maxWidth ??= svg.style.maxWidth;
    const wide = b.clientWidth < w * MIN_SCALE;
    svg.style.maxWidth = wide ? 'none' : svg.dataset.maxWidth ?? '';
    svg.style.width = wide ? `${Math.round(w * MIN_SCALE)}px` : '';
    b.classList.toggle('mermaid-wide', wide);
  }
}

let drawing = Promise.resolve();
function draw() {
  drawing = drawing.then(async () => {
    mermaid.initialize({ startOnLoad: false, theme: 'base', themeVariables: colors(), securityLevel: 'strict' });
    for (const b of blocks) {
      b.removeAttribute('data-processed');
      b.textContent = b.dataset.src ?? '';
    }
    try {
      await mermaid.run({ nodes: blocks });
    } catch (e) {
      console.error('Mermaid の図を描けませんでした', e);
    }
    fit();
  });
}

if (blocks.length) {
  draw();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', draw);
  let lastWidth = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === lastWidth) return;
    lastWidth = innerWidth;
    fit();
  });
}
