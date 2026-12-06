# Changelog

All notable changes to **Web 3D Creative Studio** are documented here.

## [2.1.0] - 2026-12-06
### Added
- **GitHub Pages Live Demo** (`.github/workflows/pages.yml`) so anyone can test the 42-effect showcase online with 1 click.
- **Zero-dependency CLI recommender** (`scripts/search-effects.mjs` + `data/catalog.json`) supporting `--sector`, `--query`, `--category`, `--gpu`, `--mobile`, and `--preset` (~150 tokens per lookup).
- **1-command multi-agent installers** (`scripts/install.ps1` for Windows, `scripts/install.sh` for macOS/Linux) + root `AGENTS.md` and `CLAUDE.md` pointers.
- **Anti-"AI Slop" audit & 8 closed Art Direction Presets** (`references/no-ai-slop-and-presets.md`).

## [2.0.0] - 2026-12-06
### Added
- **4-Layer Token-Saving Architecture** (`L0 → L1 → L2 → L3`) with `references/catalog-index.md` (>95% token reduction vs reading full showcase code).
- **PC vs Mobile & GPU/RAM Guard** (`references/performance-and-device-guard.md`): `detectDeviceProfile()`, `createLoopGuard()`, `0%` idle GPU on hidden tabs/off-screen, and `.dispose()` contract.
- **42 live 1:1 playable effects** including *Editorya 2D Wave FBO*, *Liquid Ink-Blot Navier-Stokes*, *Matrix Decrypting Text*, *Cinematic 3D Intro*, *Elastic Strings Verlet Cloth*, *Hand-Drawing SVG Dry-Brush*, *Omega Centauri 3D Cluster*, and *Skateboard Hop Preloader*.
- Showcase tab-visibility GPU pause, WebGL context release, and live GPU/Mobile badges.

## [1.0.0] - 2026-12-05
### Added
- Initial `web3d-creative-studio` skill release with Three.js/WebGL shaders, guided client discovery, mobile vertical UX, and local showcase server.
