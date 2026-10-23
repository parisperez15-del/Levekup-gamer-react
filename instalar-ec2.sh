#!/bin/bash
# =====================================================================
# instalar-ec2.sh — Deja Level-Up Gamer corriendo FIJO en AWS EC2 (Ubuntu)
# Uso (dentro de la instancia):
#   bash instalar-ec2.sh https://github.com/TU_USUARIO/levelup-gamer-react.git
# Qué hace:
#   1. Instala Node 22, git y pm2 (pm2 = mantiene la app viva y la
#      vuelve a levantar si se cae o si se reinicia el servidor).
#   2. Clona (o actualiza) el repo, instala dependencias y hace el build.
#   3. Levanta la app en el puerto 5173 con pm2 y la deja en el arranque.
# =====================================================================
set -e
REPO="$1"
CARPETA="$HOME/levelup-gamer-react"

if [ -z "$REPO" ] && [ ! -d "$CARPETA" ]; then
  echo "Falta la URL del repo. Ej: bash instalar-ec2.sh https://github.com/usuario/levelup-gamer-react.git"
  exit 1
fi

echo "== 1/4 Instalando Node 22, git y pm2 =="
sudo apt-get update -y
sudo apt-get install -y git curl
if ! command -v node >/dev/null || [ "$(node -v | cut -c2-3)" -lt 20 ]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
  sudo apt-get install -y nodejs
fi
sudo npm install -g pm2

echo "== 2/4 Descargando el proyecto =="
if [ -d "$CARPETA/.git" ]; then
  cd "$CARPETA" && git pull
else
  git clone "$REPO" "$CARPETA" && cd "$CARPETA"
fi

echo "== 3/4 Instalando dependencias y compilando =="
npm install
npm run build

echo "== 4/4 Levantando con pm2 en el puerto 5173 =="
pm2 delete levelup >/dev/null 2>&1 || true
pm2 start npm --name levelup -- run preview
pm2 save
# Hace que pm2 (y la app) parta solo cuando la instancia se reinicia
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u "$USER" --hp "$HOME" >/dev/null
pm2 save

IP=$(curl -s --max-time 3 http://checkip.amazonaws.com || echo "TU-IP-PUBLICA")
echo ""
echo "LISTO. Abre en el navegador:  http://$IP:5173"
echo "Ver estado: pm2 status   |  Ver logs: pm2 logs levelup"
