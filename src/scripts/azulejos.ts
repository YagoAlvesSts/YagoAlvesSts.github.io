// Painel de azulejos original: módulos geométricos que giram e acendem
// perto do mouse ou do dedo. Homenagem aos painéis de Athos Bulcão; não reproduz obra dele.

type Peca = { i: number; j: number; k: number; r: number; a: number; g: number };

const cor = (v: string) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

export function azulejos(c: HTMLCanvasElement) {
  const x = c.getContext("2d");
  if (!x) return;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W = 0, H = 0, S = 84, pecas: Peca[] = [], visivel = true, ac = "", az = "";
  const m = { x: -999, y: -999 };

  const tons = () => { ac = cor("--ac"); az = cor("--az"); };
  const montar = () => {
    const d = devicePixelRatio || 1;
    W = innerWidth; H = Math.min(innerHeight, 900);
    c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
    S = W < 700 ? 60 : 84; pecas = [];
    for (let j = 0; j <= H / S; j++)
      for (let i = 0; i <= W / S; i++) {
        const r = ((i * 3 + j) % 4) * Math.PI / 2;
        pecas.push({ i, j, k: (i * 5 + j * 11 + ((i * j) % 3)) % 5, r, a: r, g: 0 });
      }
  };

  const modulo = (k: number, s: number) => {
    const h = s / 2;
    if (k === 0) { x.fillStyle = az; x.fillRect(-h, -h, s * .18, s); x.fillRect(-h, h - s * .18, s, s * .18); }
    if (k === 1) { x.fillStyle = ac; x.beginPath(); x.arc(-h, -h, s * .62, 0, Math.PI / 2); x.lineTo(-h, -h); x.fill(); }
    if (k === 2) { x.fillStyle = az; x.fillRect(-s * .09, -h, s * .18, s); x.fillStyle = ac; x.fillRect(-h, -s * .09, s, s * .18); }
    if (k === 3) { x.strokeStyle = ac; x.lineWidth = s * .08;
      x.beginPath(); x.arc(h, h, s * .5, Math.PI, Math.PI * 1.5); x.stroke();
      x.beginPath(); x.arc(h, h, s * .25, Math.PI, Math.PI * 1.5); x.stroke(); }
    if (k === 4) { x.fillStyle = az; x.beginPath(); x.moveTo(-h, -h); x.lineTo(h, -h); x.lineTo(-h, h); x.fill(); }
  };

  const desenhar = () => {
    x.clearRect(0, 0, W, H);
    for (const q of pecas) {
      const cx = q.i * S + S / 2, cy = q.j * S + S / 2;
      const perto = Math.hypot(cx - m.x, cy - m.y) < 170;
      q.a += ((perto ? q.r + Math.PI / 2 : q.r) - q.a) * .08;
      q.g += ((perto ? 1 : 0) - q.g) * .08;
      const lado = Math.min(1, Math.max(0, (cx / W - .25) * 1.6));
      x.save(); x.translate(cx, cy); x.rotate(q.a);
      x.globalAlpha = .08 + .3 * lado + .55 * q.g;
      x.beginPath(); x.roundRect(-S / 2 + 2, -S / 2 + 2, S - 4, S - 4, 10); x.clip();
      modulo(q.k, S - 4); x.restore();
    }
  };

  const laco = () => { if (visivel) desenhar(); requestAnimationFrame(laco); };

  tons(); montar();
  addEventListener("resize", () => { montar(); desenhar(); });
  addEventListener("tema", () => { tons(); desenhar(); });
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }).observe(c);
  if (quieto) { desenhar(); return; }
  addEventListener("pointermove", (e) => { m.x = e.clientX; m.y = e.clientY + scrollY; });
  laco();
}
