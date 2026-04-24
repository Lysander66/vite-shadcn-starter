#!/usr/bin/env bash
set -euo pipefail

BOLD='\033[1m'
DIM='\033[2m'
CYAN='\033[0;36m'
GREEN='\033[0;32m'
RED='\033[0;31m'
RESET='\033[0m'

info()    { echo -e "  ${CYAN}→${RESET}  $*"; }
success() { echo -e "  ${GREEN}✓${RESET}  $*"; }
fatal()   { echo -e "\n  ${RED}✗${RESET}  ${BOLD}$*${RESET}\n" >&2; exit 1; }
divider() { echo -e "  ${DIM}────────────────────────────────────────${RESET}"; }

echo -e "\n  ${BOLD}${CYAN}vite-shadcn-starter${RESET}"
divider

TARGET="${1:-}"
if [[ -z "$TARGET" ]]; then
  echo -e "\n  ${BOLD}Usage:${RESET}  $0 <project-name>\n"
  exit 1
fi
[[ -e "$TARGET" ]] && fatal "Directory '$TARGET' already exists."

info "Cloning ..."
git clone --branch main --single-branch --depth 1 git@github.com:Lysander66/vite-shadcn-starter.git "$TARGET" --quiet || fatal "Clone failed."
rm -rf "$TARGET/.git"
success "Created ${BOLD}${TARGET}/${RESET}"

sed -i '' "s/\"name\": \"[^\"]*\"/\"name\": \"$TARGET\"/" "$TARGET/package.json"
success "package.json name → ${BOLD}${TARGET}${RESET}"

echo -e "\n  ${BOLD}${GREEN}Done!${RESET}  cd ${BOLD}${TARGET}${RESET} && pnpm install && pnpm dev"
echo -e "  ${DIM}       See TEMPLATE.md to wire up real auth.\n${RESET}"
