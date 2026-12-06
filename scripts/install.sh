#!/usr/bin/env bash
# Install Web 3D Creative Studio Skill on macOS / Linux
# Usage: ./scripts/install.sh [--antigravity|--claude|--cursor|--codex|--gemini|--all]
set -euo pipefail

REPO_URL="https://github.com/franxudiaz/web3d-creative-studio-skill.git"
SKILL_NAME="web3d-creative-studio"
AGENT="${1:---antigravity}"

install_to() {
  local label="$1"
  local dest="$2"
  mkdir -p "$(dirname "$dest")"
  if [ -d "$dest/.git" ]; then
    echo "Updating [$label] at $dest..."
    git -C "$dest" pull --ff-only
  else
    echo "Installing [$label] into $dest..."
    git clone --depth 1 "$REPO_URL" "$dest"
  fi
}

case "$AGENT" in
  --antigravity) install_to "antigravity" "$HOME/.gemini/config/skills/$SKILL_NAME" ;;
  --claude)      install_to "claude"      "$HOME/.claude/skills/$SKILL_NAME" ;;
  --codex)       install_to "codex"       "$HOME/.codex/skills/$SKILL_NAME" ;;
  --gemini)      install_to "gemini"      "$HOME/.gemini/skills/$SKILL_NAME" ;;
  --cursor)      install_to "cursor"      "$PWD/.agents/skills/$SKILL_NAME" ;;
  --all)
    install_to "antigravity" "$HOME/.gemini/config/skills/$SKILL_NAME"
    install_to "claude"      "$HOME/.claude/skills/$SKILL_NAME"
    install_to "codex"       "$HOME/.codex/skills/$SKILL_NAME"
    install_to "gemini"      "$HOME/.gemini/skills/$SKILL_NAME"
    ;;
  *)
    echo "Usage: $0 [--antigravity|--claude|--cursor|--codex|--gemini|--all]"
    exit 1
    ;;
esac

echo ""
echo "Done! Run 'npm run showcase' inside the skill folder to launch the 42-effect Live Showcase."
