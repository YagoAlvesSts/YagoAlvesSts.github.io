#!/usr/bin/env bash
# Copia a foto e o currículo da pasta privada da persona para public/,
# só na máquina local. Os dois estão no .gitignore até a revisão da semana 3.
set -euo pipefail
aqui="$(cd "$(dirname "$0")/.." && pwd)"
persona="$aqui/../concierge/curriculos/concierge-profissional/personas/yago"
install -m 600 "$persona/fontes/foto-portfolio.jpeg" "$aqui/public/foto.jpg"
install -m 600 "$persona/producao/Curriculo-Yago-Alves-2026-12.pdf" "$aqui/public/curriculo.pdf"
echo "Foto e currículo copiados para public/ (fora do Git)."
