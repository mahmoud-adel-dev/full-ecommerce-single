$targetDir = $PSScriptRoot
Set-Location $targetDir

$useWsl = -not (Get-Command docker -ErrorAction SilentlyContinue)

if ($useWsl) {
    $wslPath = "/mnt/" + $targetDir.Substring(0, 1).ToLower() + $targetDir.Substring(2).Replace('\', '/')
    Write-Host "[INFO] Stopping containers via WSL..." -ForegroundColor Cyan
    wsl -d Ubuntu-24.04 bash -c "cd $wslPath && docker compose down"
} else {
    Write-Host "[INFO] Stopping containers natively..." -ForegroundColor Cyan
    docker compose down
}

Write-Host "[SUCCESS] All containers stopped successfully." -ForegroundColor Green
