#!/usr/bin/env bash
# Copia a foto e o currículo da pasta privada da persona para public/,
# na máquina local. Os dois são versionados e vão ao ar no próximo push:
# rode só com a publicação do currículo aprovada.
set -euo pipefail
aqui="$(cd "$(dirname "$0")/.." && pwd)"
persona="$aqui/../concierge/curriculos/concierge-profissional/personas/yago"
install -m 600 "$persona/fontes/foto-portfolio.jpeg" "$aqui/public/foto.jpg"
install -m 600 "$persona/producao/Curriculo-Yago-Alves-2026-12c.pdf" "$aqui/public/curriculo.pdf"
# foto-mini.jpg e foto-barra.jpg são recortes do rosto da mesma foto (480 e 138 px), para os tamanhos pequenos.
echo "Foto e currículo copiados para public/ (entram no próximo commit)."
