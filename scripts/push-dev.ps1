[CmdletBinding()]
param(
    [string]$TargetRef = "HEAD",
    [switch]$AutoConfirm
)

$ErrorActionPreference = "Stop"

$currentBranch = (git branch --show-current).Trim()
if ($currentBranch -ne "dev") {
    Write-Error "push-dev.ps1 must be run from the 'dev' branch (current: '$currentBranch')."
    exit 1
}

$resolvedSha = (git rev-parse --short $TargetRef).Trim()
$subject = (git log -1 --format="%s" $TargetRef).Trim()

Write-Host "Target branch : origin/dev"
Write-Host "Target commit : $resolvedSha - $subject"

if (-not $AutoConfirm) {
    $answer = Read-Host "Push $resolvedSha to origin/dev? [y/N]"
    if ($answer -notin @("y", "Y", "yes", "YES")) {
        Write-Host "Push cancelled."
        exit 0
    }
}

git push origin "${TargetRef}:refs/heads/dev"
if ($LASTEXITCODE -ne 0) {
    Write-Error "Push failed with exit code $LASTEXITCODE."
    exit $LASTEXITCODE
}

Write-Host "Successfully pushed $resolvedSha to origin/dev."
