<#
.SYNOPSIS
Fixture suite for build/Update-AutoMergeBranch.ps1.

.DESCRIPTION
Runs the script against a fake gh, so no network or token is needed. Same
collect-then-throw shape as build/Test-WorkflowChangeAreas.ps1: this repository
uses no PowerShell test framework.
#>
[CmdletBinding()]
param ()

Set-StrictMode -Version 3.0
$ErrorActionPreference = 'Stop'

$subject = Join-Path $PSScriptRoot 'Update-AutoMergeBranch.ps1'
$findings = [System.Collections.Generic.List[string]]::new()

function New-FakePullRequest {
    param ([int] $Number, [switch] $NoAutoMerge, [switch] $Draft, [switch] $Fork)

    @{
        number            = $Number
        isDraft           = [bool] $Draft
        isCrossRepository = [bool] $Fork
        autoMergeRequest  = if ($NoAutoMerge) { $null } else { @{ mergeMethod = 'SQUASH' } }
        headRefOid        = "sha$Number"
    }
}

function Invoke-Subject {
    param (
        [object[]] $PullRequests = @(),
        [hashtable] $BehindBy = @{},
        [int[]] $RefuseUpdate = @(),
        [switch] $FailList
    )

    $updated = [System.Collections.Generic.List[string]]::new()
    $gh = {
        param ([string[]] $Arguments)
        $line = $Arguments -join ' '
        $reply = { param ($code, $text) [pscustomobject] @{ ExitCode = $code; Output = $text } }

        if ($Arguments[0] -eq 'pr') {
            if ($FailList) { return & $reply 1 'HTTP 401' }
            return & $reply 0 (ConvertTo-Json -InputObject @($PullRequests) -Depth 4)
        }
        if ($line -match 'compare/main\.\.\.sha(\d+) ') {
            return & $reply 0 "$([int] $BehindBy[[int] $Matches[1]])`n"
        }
        if ($line -match 'pulls/(\d+)/update-branch -f expected_head_sha=(\S+)$') {
            if ([int] $Matches[1] -in $RefuseUpdate) { return & $reply 1 'HTTP 422: merge conflict' }
            $updated.Add("$($Matches[1]):$($Matches[2])")
            return & $reply 0 '{}'
        }
        return & $reply 1 "unexpected gh call: $line"
    }.GetNewClosure()

    $failure = $null
    try { & $subject -Repository 'owner/name' -Gh $gh 6> $null }
    catch { $failure = $_.Exception.Message }

    [pscustomobject] @{ Updated = ($updated -join ','); Failure = $failure }
}

function Assert-Result {
    param ([string] $Name, $Result, [string] $Updated, [string] $FailureLike)

    if ($Result.Updated -ne $Updated) {
        $findings.Add("$Name`: expected updates '$Updated', got '$($Result.Updated)'.")
    }
    if ($FailureLike) {
        if ($Result.Failure -notlike $FailureLike) {
            $findings.Add("$Name`: expected a failure like '$FailureLike', got '$($Result.Failure)'.")
        }
    }
    elseif ($Result.Failure) {
        $findings.Add("$Name`: unexpected failure '$($Result.Failure)'.")
    }
}

Assert-Result 'updates a waiting branch that is behind, pinned to its head' `
    (Invoke-Subject -PullRequests (New-FakePullRequest 1) -BehindBy @{ 1 = 2 }) -Updated '1:sha1'

Assert-Result 'leaves an up-to-date branch alone' `
    (Invoke-Subject -PullRequests (New-FakePullRequest 1) -BehindBy @{ 1 = 0 }) -Updated ''

Assert-Result 'skips no-auto-merge, draft and fork pull requests' `
    (Invoke-Subject -PullRequests @(
            (New-FakePullRequest 1 -NoAutoMerge), (New-FakePullRequest 2 -Draft), (New-FakePullRequest 3 -Fork)
        ) -BehindBy @{ 1 = 1; 2 = 1; 3 = 1 }) -Updated ''

Assert-Result 'does nothing with no open pull requests' (Invoke-Subject) -Updated ''

Assert-Result 'one refused update does not stop the others, and still fails' `
    (Invoke-Subject -PullRequests @((New-FakePullRequest 1), (New-FakePullRequest 2)) `
            -BehindBy @{ 1 = 1; 2 = 1 } -RefuseUpdate 1) -Updated '2:sha2' -FailureLike 'Could not update #1.*'

Assert-Result 'a failed pull request listing fails the run' `
    (Invoke-Subject -FailList) -Updated '' -FailureLike '*HTTP 401*'

if ($findings.Count -gt 0) {
    $findings | ForEach-Object { Write-Host "FAIL $_" }
    throw "$($findings.Count) auto-merge branch update finding(s)."
}
Write-Host '6 auto-merge branch update fixtures passed.'
