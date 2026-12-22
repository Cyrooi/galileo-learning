<#
.SYNOPSIS
    Galileo GDS Reference Guide - GitHub Deployment Script (PowerShell)
.DESCRIPTION
    Creates a GitHub repository and pushes all Galileo GDS materials from E:\Ahmed Projects\galileo-learning to https://github.com/Cyrooi/galileo-learning
.NOTES
    Run from PowerShell: .\deploy-to-github.ps1
#>

param(
    [string]$GitHubUser = "Cyrooi",
    [string]$RepoName = "galileo-learning",
    [string]$RepoDescription = "Complete Galileo GDS commands reference with interactive terminal simulator, PPTX, PDF, and web version"
)

$ErrorActionPreference = "Stop"

# Colors
$Green = [ConsoleColor]::Green
$Blue = [ConsoleColor]::Blue
$Yellow = [ConsoleColor]::Yellow
$Red = [ConsoleColor]::Red
$Gray = [ConsoleColor]::Gray

function Write-Color($message, $color) {
    Write-Host $message -ForegroundColor $color
}

function Write-Step($message) {
    Write-Color "`n$message" $Blue
}

function Write-Success($message) {
    Write-Color "  ✓ $message" $Green
}

function Write-Warning($message) {
    Write-Color "  ⚠ $message" $Yellow
}

function Write-ErrorMsg($message) {
    Write-Color "  ✗ $message" $Red
}

# Header
Write-Color "========================================" $Blue
Write-Color "  Galileo GDS Reference - GitHub Deploy" $Blue
Write-Color "========================================" $Blue
Write-Host ""

$projectDir = "E:\Ahmed Projects\galileo-learning"
if (-not (Test-Path $projectDir)) {
    Write-ErrorMsg "Project directory not found at $projectDir"
    exit 1
}

Set-Location $projectDir
Write-Success "Working directory set to $projectDir"

# Check GitHub CLI
Write-Step "Checking GitHub CLI (gh)..."
if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    Write-Warning "GitHub CLI not found. Please install via winget or https://cli.github.com/"
} else {
    Write-Success "GitHub CLI found: $(gh --version | Select-Object -First 1)"
}

# Check authentication or remote
Write-Step "Checking git remote and status..."
git status

# Check if repo exists on GitHub via gh if available
$repoExists = $false
if (Get-Command gh -ErrorAction SilentlyContinue) {
    try {
        gh repo view "$GitHubUser/$RepoName" 2>$null | Out-Null
        $repoExists = $true
        Write-Success "Repository $GitHubUser/$RepoName exists on GitHub."
    }
    catch {
        $repoExists = $false
        Write-Warning "Repository $GitHubUser/$RepoName does not exist yet."
    }
}

if (-not $repoExists -and (Get-Command gh -ErrorAction SilentlyContinue)) {
    Write-Step "Creating repository on GitHub..."
    gh repo create "$GitHubUser/$RepoName" `
        --public `
        --description "$RepoDescription" `
        --source=. `
        --push `
        --remote=origin
    Write-Success "Repository created and pushed via GitHub CLI!"
} else {
    Write-Step "Setting remote and pushing..."
    git remote remove origin 2>$null
    git remote add origin "https://github.com/$GitHubUser/$RepoName.git"
    git branch -M main 2>$null
    git branch -M master 2>$null

    Write-Host "Please run the following to push:" -ForegroundColor Yellow
    Write-Host "  git push -u origin master" -ForegroundColor Cyan
    Write-Host "  (or origin main depending on your branch)" -ForegroundColor Gray
}

# Enable GitHub Pages if gh available
if (Get-Command gh -ErrorAction SilentlyContinue) {
    Write-Step "Configuring GitHub Pages..."
    try {
        gh api repos/$GitHubUser/$RepoName/pages `
            --method POST `
            -f source[branch]=master `
            -f source[path]="/web" 2>$null
        Write-Success "GitHub Pages configured"
    }
    catch {
        try {
            gh api repos/$GitHubUser/$RepoName/pages `
                --method POST `
                -f source[branch]=main `
                -f source[path]="/web" 2>$null
            Write-Success "GitHub Pages configured (main branch)"
        }
        catch {
            Write-Warning "Pages configuration skipped or already set."
        }
    }
}

# Final output
$pagesUrl = "https://$GitHubUser.github.io/$RepoName/"

Write-Host ""
Write-Color "========================================" $Green
Write-Color "  ✅ DEPLOYMENT SCRIPT COMPLETE!" $Green
Write-Color "========================================" $Green
Write-Host ""
Write-Host "Repository: $(Write-Color "https://github.com/$GitHubUser/$RepoName" $Blue)"
Write-Host "Live Site:  $(Write-Color "$pagesUrl" $Blue)"
Write-Host ""
