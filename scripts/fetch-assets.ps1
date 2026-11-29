# 기존 사이트(gridax.co.kr)에서 이미지·영상을 내려받아 assets\ 에 저장합니다. (Windows PowerShell)
$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')
$base = 'http://www.gridax.co.kr'
Get-Content 'scripts/assets.txt' | Where-Object { $_ -and -not $_.StartsWith('#') } | ForEach-Object {
  $parts = $_ -split '\s+'
  $src = $parts[0]; $dest = $parts[1]
  New-Item -ItemType Directory -Force -Path (Split-Path $dest) | Out-Null
  Write-Host "다운로드 $src -> $dest"
  Invoke-WebRequest -Uri "$base/$src" -OutFile $dest -UseBasicParsing
}
Write-Host '완료'
