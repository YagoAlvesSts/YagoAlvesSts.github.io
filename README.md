# Portfólio de Yago Alves

Site estático em Astro com Tailwind, publicado no GitHub Pages (`.github/workflows/deploy.yml`).

- Texto e números: `src/data/site.ts`. Os componentes em `src/components/` só desenham.
- Fundo de azulejos: `src/scripts/azulejos.ts` (padrão original, homenagem aos painéis de Athos Bulcão). Curvas de relevo dos projetos: `src/scripts/relevo.ts`.
- Tema escuro por padrão; o botão grava o claro no navegador de quem visita.
- Foto e currículo ficam em `public/`; `scripts/trazer-privados.sh` atualiza os dois a partir da cópia local.

## Rodar sem instalar Node

```sh
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD":/app -w /app node:22-slim sh -c "npm ci && npx astro build"
cd dist && python3 -m http.server 4321   # abra http://localhost:4321
```
