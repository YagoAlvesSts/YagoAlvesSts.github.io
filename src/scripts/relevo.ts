// Curvas de relevo do cerrado no fundo dos cartões de projeto.
const cor = (v: string) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

export function relevo(telas: NodeListOf<HTMLCanvasElement>) {
  const desenhar = () =>
    telas.forEach((cv, n) => {
      const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1, g = cv.getContext("2d");
      if (!g) return;
      cv.width = r.width * d; cv.height = r.height * d; g.setTransform(d, 0, 0, d, 0, 0);
      for (let k = 0; k < 14; k++) {
        g.beginPath();
        for (let px = 0; px <= r.width; px += 6) {
          const y = r.height * (.25 + k * .06) + Math.sin(px * .012 + k * .7 + n * 2) * 18 + Math.sin(px * .031 + k) * 8;
          if (px) g.lineTo(px, y); else g.moveTo(px, y);
        }
        const sol = k === 6;
        g.strokeStyle = cor(sol ? "--sol" : "--ac"); g.globalAlpha = sol ? .5 : .13; g.lineWidth = sol ? 1.5 : 1;
        g.stroke();
      }
    });
  desenhar();
  addEventListener("resize", desenhar);
  addEventListener("tema", desenhar);
}
