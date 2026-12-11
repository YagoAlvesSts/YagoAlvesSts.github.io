# Portfólio de Yago Alves

Site estático em Astro com Tailwind, publicado no GitHub Pages (`.github/workflows/deploy.yml`).

- Texto e números: `src/data/site.ts`. Os componentes em `src/components/` só desenham.
- A abertura (`src/components/Mosaico.astro`): um trecho de Python que se desfaz com a rolagem; cada linha vira um cartão de Competências e a foto vai para a barra (`src/scripts/mosaico.ts`).
- Duas palavras viajam entre seções pela linha da flecha, na margem, só em tela larga (`src/scripts/viagem.ts`): `data-sai="id"` marca a saída e `data-pousa="id"` a chegada.
- Desenho do dado de cada resultado: `src/components/Prova.astro`. Curvas de relevo dos projetos: `src/scripts/relevo.ts`.
- O tema segue o botão da barra, que grava a escolha no navegador de quem visita.
- Foto e currículo ficam em `public/`; `scripts/trazer-privados.sh` atualiza os dois a partir da cópia local.

## Rodar sem instalar Node

```sh
docker run --rm -u "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD":/app -w /app node:24-slim sh -c "npm ci && npx astro build"
cd dist && python3 -m http.server 4321   # abra http://localhost:4321
```
