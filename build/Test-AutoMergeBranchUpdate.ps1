<#
.SYNOPSIS
Fixture suite for build/Update-AutoMergeBranch.ps1.

.DESCRIPTION
Runs the script against real git repositories in a temporary folder, with a fake
gh and a fake Claude, so no network or token is needed. Same collect-then-throw
shape as build/Test-WorkflowChangeAreas.ps1: this repository uses no PowerShell
test framework.
#>
[CmdletBinding()]
param ()

Set-StrictMode -Version 3.0
$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false

$subject = Join-Path $PSScriptRoot 'Update-AutoMergeBranch.ps1'
$findings = [System.Collections.Generic.List[string]]::new()
$checks = 0
$root = Join-Path ([IO.Path]::GetTempPath()) "auto-merge-fixtures-$([guid]::NewGuid().ToString('N'))"

function Invoke-FixtureGit {
    $output = @(& git -C $script:clone -c user.name=Fixture -c user.email=fixture@example.invalid -c commit.gpgSign=false @args 2>&1)
    if ($LASTEXITCODE -ne 0) { throw "fixture git $($args -join ' ') failed: $($output | Out-String)" }
    return ($output -join "`n")
}

# Writes, deletes ($null) and commits files on the current branch.
function Set-FixtureCommit {
    param ([hashtable] $Files, [string] $Message = 'change')

    foreach ($name in $Files.Keys) {
        $path = Join-Path $script:clone $name
        if ($null -eq $Files[$name]) { Remove-Item -LiteralPath $path; continue }
        [void] (New-Item -ItemType Directory -Path (Split-Path $path -Parent) -Force)
        if ($Files[$name] -is [byte[]]) { [IO.File]::WriteAllBytes($path, $Files[$name]) }
        else { [IO.File]::WriteAllText($path, $Files[$name]) }
    }
    [void] (Invoke-FixtureGit add --all)
    [void] (Invoke-FixtureGit commit --quiet --allow-empty -m $Message)
}

# A bare origin and a clone. Branches is number -> files changed on that branch;
# Main is what lands on main afterwards. Both start from Base.
function New-Fixture {
    param ([hashtable] $Base = @{}, [hashtable] $Main, [hashtable] $Branches)

    $folder = Join-Path $root ([guid]::NewGuid().ToString('N'))
    $origin = Join-Path $folder 'origin.git'
    $script:clone = Join-Path $folder 'clone'
    [void] (New-Item -ItemType Directory -Path $script:clone -Force)
    & git init --quiet --bare --initial-branch=main $origin
    & git init --quiet --initial-branch=main $script:clone
    [void] (Invoke-FixtureGit config core.autocrlf false)
    [void] (Invoke-FixtureGit remote add origin $origin)
    Set-FixtureCommit (@{ 'readme.md' = "readme`n" } + $Base) 'base'
    foreach ($number in $Branches.Keys) {
        [void] (Invoke-FixtureGit switch --quiet -c "post/$number" main)
        Set-FixtureCommit $Branches[$number]
    }
    [void] (Invoke-FixtureGit switch --quiet main)
    if ($Main) { Set-FixtureCommit $Main }
    [void] (Invoke-FixtureGit push --quiet origin --all)
}

function New-FakePullRequest {
    param ([int] $Number, [switch] $NoAutoMerge, [switch] $Draft, [switch] $Fork)

    @{
        number            = $Number
        isDraft           = [bool] $Draft
        isCrossRepository = [bool] $Fork
        autoMergeRequest  = if ($NoAutoMerge) { $null } else { @{ mergeMethod = 'SQUASH' } }
        headRefName       = "post/$Number"
    }
}

# Runs the script. Answer stands in for Claude: a script block that receives the
# prompt and how many times it was asked. Without one, asking is an error.
function Invoke-Subject {
    param ([object[]] $PullRequests = @(New-FakePullRequest 1), [scriptblock] $Answer, [switch] $FailList)

    $asked = [System.Collections.Generic.List[string]]::new()
    $gh = {
        param ([string[]] $Arguments)
        if ($FailList) { return [pscustomobject] @{ ExitCode = 1; Output = 'HTTP 401' } }
        if ("$Arguments" -notlike 'pr list*') { return [pscustomobject] @{ ExitCode = 1; Output = "unexpected gh call: $Arguments" } }
        [pscustomobject] @{ ExitCode = 0; Output = (ConvertTo-Json -InputObject @($PullRequests) -Depth 4) }
    }.GetNewClosure()
    $claude = {
        param ([string] $Prompt, [string] $Schema)
        $asked.Add($Prompt)
        if (-not $Answer) { throw 'Claude was not expected to be asked.' }
        & $Answer $Prompt $asked.Count
    }.GetNewClosure()

    $failure = $null
    $before = Invoke-FixtureGit ls-remote origin
    try { & $subject -Repository 'owner/name' -RepositoryPath $script:clone -Gh $gh -Claude $claude 6> $null }
    catch { $failure = $_.Exception.Message }
    [void] (Invoke-FixtureGit fetch --quiet origin)

    [pscustomobject] @{
        Failure = $failure
        Asked   = $asked.Count
        Pushed  = (Invoke-FixtureGit ls-remote origin) -ne $before
        # Only the clone's own checkout may be left.
        Clean   = @((Invoke-FixtureGit worktree list) -split "`n").Count -eq 1
    }
}

function New-Answer {
    param ([string[]] $Text, [string] $CannotResolve = '')
    $number = 0
    [pscustomobject] @{
        cannotResolve = $CannotResolve
        resolutions   = @($Text | ForEach-Object { $number++; [pscustomobject] @{ conflict = $number; text = $_ } })
    }
}

function Assert-That {
    param ([string] $Name, [bool] $Condition, [string] $Detail)
    $script:checks++
    if (-not $Condition) { $findings.Add("$Name $Detail".Trim()) }
}

function Assert-Updated {
    param ([string] $Name, $Result, [int] $Asked = 0, [int] $Number = 1)

    $behind = Invoke-FixtureGit rev-list --count "origin/post/$Number..origin/main"
    Assert-That $Name (-not $Result.Failure) "- unexpected failure: $($Result.Failure)"
    Assert-That $Name ($behind -eq '0') "- the branch is still $behind commit(s) behind."
    Assert-That $Name ($Result.Asked -eq $Asked) "- Claude was asked $($Result.Asked) time(s), expected $Asked."
    Assert-That $Name $Result.Clean '- a temporary worktree was left behind.'
}

function Assert-Refused {
    param ([string] $Name, $Result, [string] $Like, [int] $Asked = 0)

    Assert-That $Name ("$($Result.Failure)" -like $Like) "- expected a failure like '$Like', got '$($Result.Failure)'."
    Assert-That $Name (-not $Result.Pushed) '- something was pushed.'
    Assert-That $Name ($Result.Asked -eq $Asked) "- Claude was asked $($Result.Asked) time(s), expected $Asked."
    Assert-That $Name $Result.Clean '- a temporary worktree was left behind.'
}

function Assert-FileText {
    param ([string] $Name, [string] $File, [string] $Expected, [int] $Number = 1)
    $actual = Invoke-FixtureGit show "origin/post/${Number}:$File"
    Assert-That $Name ($actual -ceq $Expected.TrimEnd("`n")) "- $File is:`n$actual"
}

function New-SeriesPage {
    param ([string[]] $Posts)
    $entries = ($Posts | ForEach-Object { "        {`n          label: 'Exhibit $_',`n          title: 'Post $_',`n          href: '/post-$_/'`n        }" }) -join ",`n"
    "export default () => (`n    <ContentHub`n      entries={[`n$entries`n      ]}`n    />`n);`n"
}

$series = 'docs/src/pages/series/throwback-thursdays.tsx'
$post = 'docs/blog/post.md'

try {
    # Which pull requests are touched.
    New-Fixture -Main @{ 'a.md' = "a`n" } -Branches @{ 1 = @{ 'b.md' = "b`n" } }
    $old = Invoke-FixtureGit rev-parse origin/post/1
    $name = 'updates a waiting branch that is behind'
    Assert-Updated $name (Invoke-Subject)
    Assert-That $name ((Invoke-FixtureGit rev-parse 'origin/post/1^1') -eq $old) '- the old head is not the first parent.'

    New-Fixture -Branches @{ 1 = @{ 'b.md' = "b`n" } }
    $name = 'leaves an up-to-date branch alone'
    $result = Invoke-Subject
    Assert-Updated $name $result
    Assert-That $name (-not $result.Pushed) '- something was pushed.'

    New-Fixture -Main @{ 'a.md' = "a`n" } -Branches @{ 1 = @{ 'b.md' = "b`n" }; 2 = @{ 'c.md' = "c`n" }; 3 = @{ 'd.md' = "d`n" } }
    $result = Invoke-Subject -PullRequests @((New-FakePullRequest 1 -NoAutoMerge), (New-FakePullRequest 2 -Draft), (New-FakePullRequest 3 -Fork))
    Assert-That 'skips no-auto-merge, draft and fork pull requests' (-not $result.Failure -and -not $result.Pushed) "- $($result.Failure)"

    Assert-That 'does nothing with no open pull requests' (-not (Invoke-Subject -PullRequests @()).Failure)
    Assert-Refused 'a failed pull request listing fails the run' (Invoke-Subject -FailList) '*HTTP 401*'

    # Series pages.
    New-Fixture -Base @{ $series = (New-SeriesPage '001', '002') } `
        -Main @{ $series = (New-SeriesPage '001', '002', '003') } `
        -Branches @{ 1 = @{ $series = (New-SeriesPage '001', '002', '004') } }
    $name = 'keeps both posts added to a series page, without Claude'
    Assert-Updated $name (Invoke-Subject)
    Assert-FileText $name $series (New-SeriesPage '001', '002', '003', '004')
    Assert-That $name ((Invoke-FixtureGit log -1 --format=%B origin/post/1) -like "*$series*") '- the commit does not name the file.'

    New-Fixture -Base @{ $series = (New-SeriesPage '001') } `
        -Main @{ $series = (New-SeriesPage '001', '002') } `
        -Branches @{ 1 = @{ $series = (New-SeriesPage '001', '002', '003') } }
    Assert-Refused 'does not keep both when a post is on both sides' `
        (Invoke-Subject -Answer { New-Answer @() -CannotResolve 'left to Claude' }) '*left to Claude*' -Asked 2

    New-Fixture -Base @{ $series = (New-SeriesPage '001', '002') } `
        -Main @{ $series = (New-SeriesPage '001', '002', '003') } `
        -Branches @{
        1 = @{ $series = (New-SeriesPage '001', '002', '004') }
        2 = @{ $series = "entirely different`n" }
        3 = @{ 'b.md' = "b`n" }
    }
    $result = Invoke-Subject -PullRequests @((New-FakePullRequest 1), (New-FakePullRequest 2), (New-FakePullRequest 3)) `
        -Answer { New-Answer @() -CannotResolve 'nothing in common' }
    $name = 'one refused branch does not stop the others, and still fails'
    Assert-That $name ($result.Failure -like 'Could not update #2 (*nothing in common*') "- got '$($result.Failure)'."
    foreach ($number in 1, 3) {
        Assert-That $name ((Invoke-FixtureGit rev-list --count "origin/post/$number..origin/main") -eq '0') "- #$number was not updated."
    }

    # Claude. "=======" is a Markdown heading underline here, not a marker.
    $page = { param ($line) "Title`n=======`n`n$line`n`nThe end.`n" }
    $edit = @{
        Base     = @{ $post = (& $page 'The old cat sat.') }
        Main     = @{ $post = (& $page 'The old cat sat down.') }
        Branches = @{ 1 = @{ $post = (& $page 'The grey cat sat.') } }
    }
    New-Fixture @edit
    $name = 'uses the text Claude combined, and changes nothing else'
    Assert-Updated $name (Invoke-Subject -Answer { New-Answer 'The grey cat sat down.' }) -Asked 1
    Assert-FileText $name $post (& $page 'The grey cat sat down.')

    New-Fixture @edit
    Assert-Updated 'asks once more after a refused answer' `
        (Invoke-Subject -Answer { param ($prompt, $count) New-Answer ($count -eq 1 ? 'An invented sentence.' : 'The grey cat sat down.') }) -Asked 2

    New-Fixture @edit
    Assert-Refused 'refuses words that are not in the file' `
        (Invoke-Subject -Answer { New-Answer 'The grey cat sat down happily.' }) '*added words that are not in the file: happily*' -Asked 2
    New-Fixture @edit
    Assert-Refused 'refuses an answer that drops both sides' (Invoke-Subject -Answer { New-Answer '' }) '*dropped both sides*' -Asked 2
    New-Fixture @edit
    Assert-Refused 'refuses leftover conflict markers' `
        (Invoke-Subject -Answer { New-Answer "<<<<<<< `nThe grey cat sat down." }) '*left conflict markers*' -Asked 2
    New-Fixture @edit
    Assert-Refused 'refuses a missing answer' (Invoke-Subject -Answer { New-Answer @() }) '*returned 0 answers for conflict 1*' -Asked 2
    New-Fixture @edit
    Assert-Refused 'reports what Claude could not resolve' `
        (Invoke-Subject -Answer { New-Answer @() -CannotResolve 'needs a new sentence' }) "*conflict in ${post}: *needs a new sentence*" -Asked 2

    # Never resolved automatically.
    New-Fixture -Base @{ '.github/workflows/x.yml' = "a: 1`n" } -Main @{ '.github/workflows/x.yml' = "a: 2`n" } `
        -Branches @{ 1 = @{ '.github/workflows/x.yml' = "a: 3`n" } }
    Assert-Refused 'refuses a conflict under .github' (Invoke-Subject) '*files under .github/*'
    New-Fixture -Base @{ $post = "one`n" } -Main @{ $post = $null } -Branches @{ 1 = @{ $post = "two`n" } }
    Assert-Refused 'refuses a deleted file' (Invoke-Subject) '*one side deleted*'
    New-Fixture -Base @{ 'x.png' = [byte[]] (0, 1, 2) } -Main @{ 'x.png' = [byte[]] (0, 1, 3) } -Branches @{ 1 = @{ 'x.png' = [byte[]] (0, 1, 4) } }
    Assert-Refused 'refuses a binary file' (Invoke-Subject) '*binary file*'

    # Someone pushes to the branch while its conflict is being resolved.
    New-Fixture @edit
    $moving = $script:clone
    $result = Invoke-Subject -Answer {
        & git -C $moving switch --quiet post/1
        & git -C $moving -c user.name=Fixture -c user.email=fixture@example.invalid -c commit.gpgSign=false commit --quiet --allow-empty -m moved
        & git -C $moving push --quiet origin post/1
        New-Answer 'The grey cat sat down.'
    }.GetNewClosure()
    $name = 'does not overwrite a branch that moved'
    Assert-That $name ($result.Failure -like '*push*') "- got '$($result.Failure)'."
    Assert-That $name ((Invoke-FixtureGit log -1 --format=%s origin/post/1) -eq 'moved') '- the new head was replaced.'
}
finally {
    if (Test-Path -LiteralPath $root) { Remove-Item -LiteralPath $root -Recurse -Force }
}

if ($findings.Count -gt 0) {
    $findings | ForEach-Object { Write-Host "FAIL $_" }
    throw "$($findings.Count) auto-merge branch update finding(s)."
}
Write-Host "$checks auto-merge branch update checks passed."
