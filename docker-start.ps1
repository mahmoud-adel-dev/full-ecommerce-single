param (
    [switch]$Build,
    [switch]$ServicesOnly,
    [switch]$Logs
)

$targetDir = $PSScriptRoot
Set-Location $targetDir

# Determine whether to run docker natively or via WSL
$useWsl = -not (Get-Command docker -ErrorAction SilentlyContinue)

$composeCmd = "docker compose"
if ($useWsl) {
    # Convert path to WSL format
    $wslPath = "/mnt/" + $targetDir.Substring(0, 1).ToLower() + $targetDir.Substring(2).Replace('\', '/')
    Write-Host "[INFO] Docker detected via WSL. Using WSL Ubuntu environment..." -ForegroundColor Cyan
    
    $argsList = "up -d"
    if ($Build) { $argsList += " --build" }
    if ($ServicesOnly) { $argsList += " postgres redis" }
    
    $cmd = "cd $wslPath && docker compose $argsList"
    wsl -d Ubuntu-24.04 bash -c "$cmd"
    
    if ($Logs) {
        wsl -d Ubuntu-24.04 bash -c "cd $wslPath && docker compose logs -f"
    }
} else {
    Write-Host "[INFO] Running native Docker Compose..." -ForegroundColor Cyan
    $argsList = @("compose", "up", "-d")
    if ($Build) { $argsList += "--build" }
    if ($ServicesOnly) { $argsList += @("postgres", "redis") }
    
    & docker @argsList
    
    if ($Logs) {
        docker compose logs -f
    }
}

Write-Host "`n[SUCCESS] Containers are spinning up!" -ForegroundColor Green
Write-Host "Services available at:" -ForegroundColor Yellow
Write-Host "- Storefront: http://localhost:8000" -ForegroundColor White
Write-Host "- Medusa Backend: http://localhost:9000" -ForegroundColor White
Write-Host "- Admin Dashboard: http://localhost:9000/app" -ForegroundColor White
Write-Host "- PostgreSQL: localhost:5432" -ForegroundColor White
Write-Host "- Redis: localhost:6379" -ForegroundColor White
