# Install Web 3D Creative Studio Skill on Windows (PowerShell)
# Usage: .\scripts\install.ps1 [-Agent antigravity|claude|cursor|codex|gemini|all]
param(
  [ValidateSet('antigravity', 'claude', 'cursor', 'codex', 'gemini', 'all')]
  [string]$Agent = 'antigravity'
)

$RepoUrl = 'https://github.com/franxudiaz/web3d-creative-studio-skill.git'
$SkillName = 'web3d-creative-studio'

$Targets = @{
  antigravity = Join-Path $env:USERPROFILE ".gemini\config\skills\$SkillName"
  claude      = Join-Path $env:USERPROFILE ".claude\skills\$SkillName"
  codex       = Join-Path $env:USERPROFILE ".codex\skills\$SkillName"
  gemini      = Join-Path $env:USERPROFILE ".gemini\skills\$SkillName"
  cursor      = Join-Path (Get-Location) ".agents\skills\$SkillName"
}

$Selected = if ($Agent -eq 'all') { @('antigravity', 'claude', 'codex', 'gemini') } else { @($Agent) }

foreach ($a in $Selected) {
  $dest = $Targets[$a]
  $parent = Split-Path $dest -Parent
  New-Item -ItemType Directory -Force -Path $parent | Out-Null

  if (Test-Path (Join-Path $dest '.git')) {
    Write-Host "Updating [$a] at $dest..." -ForegroundColor Cyan
    git -C $dest pull --ff-only
  } else {
    Write-Host "Installing [$a] into $dest..." -ForegroundColor Green
    git clone --depth 1 $RepoUrl $dest
  }
}

Write-Host "`nDone! Run 'npm run showcase' inside the installed folder to open the 42-effect Live Showcase." -ForegroundColor Green
