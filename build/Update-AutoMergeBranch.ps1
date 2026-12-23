<#
.SYNOPSIS
Brings pull requests that are waiting on auto-merge up to date with their base.

.DESCRIPTION
main requires a branch to be up to date before it merges, and GitHub's
auto-merge does not update branches itself, so each merge strands the other
waiting pull requests. This updates every open pull request that has auto-merge
enabled, is not a draft, comes from this repository and is behind the base.

One pull request failing to update (a merge conflict, a refused push) does not
stop the others; the script throws after all of them have been tried.

GH_TOKEN must be a user or app token, not the workflow's GITHUB_TOKEN: a branch
update made with GITHUB_TOKEN starts no workflow runs, so the required checks
would never report on the new head.

.PARAMETER Repository
owner/name of the repository.

.PARAMETER BaseBranch
The branch the pull requests merge into.

.PARAMETER Gh
Runs one gh command. Receives the argument array and returns an object with
ExitCode and Output. Replaced by Test-AutoMergeBranchUpdate.ps1.
#>
[CmdletBinding()]
param (
    [Parameter(Mandatory)]
    [ValidatePattern('^[^/\s]+/[^/\s]+$')]
    [string] $Repository,

    [Parameter()]
    [ValidateNotNullOrEmpty()]
    [string] $BaseBranch = 'main',

    [Parameter()]
    [scriptblock] $Gh = {
        param ([string[]] $Arguments)
        $all = @(& gh @Arguments 2>&1)
        $code = $LASTEXITCODE
        # stderr is kept only for failures: gh can print notices there on
        # success, which would corrupt the JSON.
        if ($code -eq 0) { $all = @($all | Where-Object { $_ -isnot [System.Management.Automation.ErrorRecord] }) }
        [pscustomobject] @{ ExitCode = $code; Output = ($all | Out-String) }
    }
)

Set-StrictMode -Version 3.0
$ErrorActionPreference = 'Stop'
# Exit codes are checked by hand so one failed update cannot abort the rest.
$PSNativeCommandUseErrorActionPreference = $false

function Invoke-RequiredGh {
    param ([Parameter(Mandatory)] [string[]] $Arguments)

    $result = & $Gh $Arguments
    if ($result.ExitCode -ne 0) {
        throw "gh $($Arguments -join ' ') failed with exit code $($result.ExitCode): $($result.Output)"
    }
    return $result.Output
}

$limit = 200
$json = Invoke-RequiredGh @(
    'pr', 'list', '--repo', $Repository, '--base', $BaseBranch, '--state', 'open',
    '--limit', "$limit", '--json', 'number,isDraft,isCrossRepository,autoMergeRequest,headRefOid'
)
$pullRequests = @($json | ConvertFrom-Json)
if ($pullRequests.Count -ge $limit) {
    Write-Host "::warning::$limit open pull requests were returned; any beyond that were not considered."
}

$waiting = @($pullRequests | Where-Object {
        $null -ne $_.autoMergeRequest -and -not $_.isDraft -and -not $_.isCrossRepository
    } | Sort-Object number)
Write-Host "$($waiting.Count) pull request(s) waiting on auto-merge."

$failures = [System.Collections.Generic.List[string]]::new()
foreach ($pullRequest in $waiting) {
    $number = $pullRequest.number
    try {
        # compare, not mergeStateStatus: GitHub reports UNKNOWN for a while
        # after the base moves, which is exactly when this runs.
        $behind = [int] (Invoke-RequiredGh @(
                'api', "repos/$Repository/compare/$BaseBranch...$($pullRequest.headRefOid)", '--jq', '.behind_by'
            )).Trim()
        if ($behind -eq 0) {
            Write-Host "#${number}: already up to date."
            continue
        }

        [void] (Invoke-RequiredGh @(
                'api', '--method', 'PUT', "repos/$Repository/pulls/$number/update-branch",
                '-f', "expected_head_sha=$($pullRequest.headRefOid)"
            ))
        Write-Host "#${number}: was $behind commit(s) behind; update requested."
    }
    catch {
        Write-Host "::error::#${number}: $($_.Exception.Message)"
        $failures.Add("#$number")
    }
}

if ($failures.Count -gt 0) {
    throw "Could not update $($failures -join ', '). Update or resolve each one on its pull request page."
}
