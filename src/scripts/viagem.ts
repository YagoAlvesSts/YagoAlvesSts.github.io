// Uma palavra sai de uma seção e reaparece como título na seguinte. No caminho ela desce em pé pela linha
// da flecha, na margem, onde não há conteúdo para cobrir. Só em tela larga e sem movimento reduzido.
export function viagem() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ponta = document.querySelector<HTMLElement>(".ponta")!;
  const pares = [...document.querySelectorAll<HTMLElement>("[data-sai]")].flatMap((sai) => {
    const pousa = document.querySelector<HTMLElement>(`[data-pousa="${sai.dataset.sai}"]`);
    if (!pousa) return [];
    const eu = document.createElement("span");
    eu.className = "viagem"; eu.textContent = sai.textContent; eu.setAttribute("aria-hidden", "true");
    document.body.append(eu);
    return [{ sai, pousa, eu, indo: false }];
  });
  const passo = () => {
    const p = ponta.getBoundingClientRect(), vh = innerHeight;
    for (const par of pares) {
      const longe = par.pousa.getBoundingClientRect().top > vh * .62;
      const indo = innerWidth >= 1024 && par.sai.getBoundingClientRect().top < vh * .45 && longe;
      par.eu.classList.toggle("indo", indo);
      if (indo) par.eu.style.transform = `translate(${p.left + p.width / 2 - par.eu.offsetWidth / 2}px, ${vh * .62 - 10 - par.eu.offsetHeight}px)`;
      if (par.indo && !indo && !longe) { par.pousa.classList.remove("pousou"); void par.pousa.offsetWidth; par.pousa.classList.add("pousou"); }
      par.indo = indo;
    }
  };
  let pedido = 0;
  const pede = () => { if (!pedido) pedido = requestAnimationFrame(() => { pedido = 0; passo(); }); };
  addEventListener("scroll", pede, { passive: true });
  addEventListener("resize", pede);
  pede();
}
