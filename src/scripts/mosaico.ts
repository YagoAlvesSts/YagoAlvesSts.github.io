// O elemento da abertura se solta com a rolagem. Em tela larga, as palavras descem em fila pela direita
// (onde não há texto), abrem-se em colunas e só então em linhas: assim nunca passam umas sobre as outras.
// Em tela estreita, cada palavra vira um ponto que desce pela linha da flecha até o cartão dela aparecer.
// Tudo sai da posição da página: subir remonta tudo. Com movimento reduzido, nada se move.

const limita = (v: number) => Math.max(0, Math.min(1, v));
const suave = (k: number) => k * k * (3 - 2 * k);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export function mosaico() {
  const raiz = document.documentElement;
  const foto = document.getElementById("foto-abertura") as HTMLImageElement, ninho = document.getElementById("foto-barra")!;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { raiz.classList.add("foto-na-barra"); return; }
  const pecas = [...document.querySelectorAll<HTMLElement>(".pecas [data-peca]")];
  const cartoes = [...document.querySelectorAll<HTMLElement>("#competencias .cp")];
  const desenho = document.querySelector<HTMLElement>(".mosaico")!;
  const grade = cartoes[0].parentElement!, secao = document.getElementById("competencias")!;
  const camada = document.createElement("div");
  camada.className = "voo"; camada.setAttribute("aria-hidden", "true");
  const voos = pecas.map((p) => {
    const v = document.createElement("div");
    v.className = p.className; v.innerHTML = p.innerHTML;
    v.querySelector("code")?.remove();
    const b = v.querySelector("b")!, nome = cartoes[+p.dataset.peca!].querySelector("h3")!.textContent!, resto = document.createElement("span");
    resto.textContent = nome.slice(b.textContent!.length);
    b.append(resto);
    camada.append(v);
    return v;
  });
  const retrato = foto.cloneNode() as HTMLImageElement;
  retrato.removeAttribute("id"); retrato.className = ""; retrato.alt = "";
  camada.append(retrato);
  document.body.append(camada);

  const por = (e: HTMLElement, x: number, y: number, w: number, h: number, g = 0) => {
    e.style.visibility = "visible"; e.style.width = `${w}px`; e.style.height = `${h}px`;
    e.style.transform = `translate(${x}px, ${y}px) rotate(${g}deg)`;
  };

  const passo = () => {
    const Y = scrollY, vh = innerHeight, solta = vh * .04;

    // A foto sobe para a barra e fica.
    const kf = suave(limita((Y - solta) / (vh * .4))), a = foto.getBoundingClientRect(), n = ninho.getBoundingClientRect();
    foto.classList.toggle("solto", kf > 0);
    raiz.classList.toggle("foto-na-barra", kf === 1);
    if (kf > 0 && kf < 1) por(retrato, mix(a.left, n.left, Math.pow(kf, 2.2)), mix(a.top, n.top, 1 - Math.pow(1 - kf, 2.6)), mix(a.width, n.width, kf), mix(a.height, n.height, kf));
    else retrato.style.visibility = "hidden";

    // O desenho em volta se desfaz enquanto as palavras saem.
    desenho.style.setProperty("--s", String(suave(limita((Y - solta) / (vh * .3)))));
    const g = grade.getBoundingClientRect(), largo = innerWidth >= 1024;
    const limpo = g.top - secao.getBoundingClientRect().top, fim = limpo + 16;
    const etapa = (de: number, ate: number) => suave(limita((fim + vh * de - g.top) / (vh * (de - ate))));
    const desce = limita((Y - solta) / Math.max(1, Y + g.top - fim - vh * .3 - solta));
    const colunas = etapa(.3, .18), linhas = etapa(.18, .08), abre = etapa(.08, 0);
    const maior = Math.max(...pecas.map((p) => p.offsetWidth));
    const trilho = (document.querySelector(".ponta")?.getBoundingClientRect().left ?? 3) + 1;
    let fila = 0;
    pecas.forEach((p, i) => {
      const o = p.getBoundingClientRect(), c = cartoes[i].getBoundingClientRect(), v = voos[i];
      v.style.setProperty("--fs", getComputedStyle(p.querySelector("b")!).fontSize);
      const parte = largo ? solta : solta + i * vh * .015;
      const chega = Math.max(parte + vh * .3, largo ? Y + g.top - fim : Y + c.top - vh * .8);
      const todo = limita((Y - parte) / (chega - parte));
      p.classList.toggle("solto", todo > 0);
      cartoes[i].classList.toggle("vem", todo < 1);
      if (todo === 0 || todo === 1) { v.style.visibility = "hidden"; return; }
      if (largo) {
        v.classList.remove("graos"); v.style.setProperty("--f", "1"); v.style.setProperty("--k", String(abre));
        const k = suave(desce), x = mix(o.left, g.right - maior, suave(limita(desce * 2.5))), y = mix(o.top, g.top + 8 + i * Math.min(o.height + 2, (g.height - 60) / 6), k);
        por(v, mix(x, c.left, colunas), mix(y, c.top, linhas), mix(o.width, c.width, abre), mix(o.height, c.height, abre));
      } else {
        // Vira um ponto: vai para a margem, desce pela linha da flecha (onde não há texto) e acende o cartão.
        const vai = limita((Y - parte) / (vh * .16)), vem = suave(limita((Y - (chega - vh * .3)) / (vh * .3))), T = 12;
        const fy = vh * .58 - fila * 17;
        if (vai > .5 && vem < .5) fila++;
        v.classList.add("graos");
        por(v, mix(o.left, trilho, suave(limita(vai * 2))), mix(mix(o.top + o.height / 2 - 6, fy, suave(limita(vai * 2 - 1))), c.top + 30, vem), T, T);
      }
    });
  };
  let pedido = 0;
  const pede = () => { if (!pedido) pedido = requestAnimationFrame(() => { pedido = 0; passo(); }); };
  addEventListener("scroll", pede, { passive: true });
  addEventListener("resize", pede);
  document.fonts?.ready.then(pede);
  pede();
}
