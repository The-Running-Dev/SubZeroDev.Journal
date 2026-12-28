<#
.SYNOPSIS
Validates discovery routes and feeds in a production documentation artifact.

.DESCRIPTION
Checks the route contract that only exists after a production Docusaurus build:
canonical and compatibility pages, the archive, the tag index and every
predefined tag page, and the RSS and Atom feeds. It also proves that the
Journal identity is rendered with the SubZeroDev Journal masthead brand,
and that the authoring template was excluded from blog discovery.
#>
[CmdletBinding()]
param (
    [Parameter()]
    [ValidateNotNullOrEmpty()]
    [string] $OutputPath = 'artifacts/docs',

    [Parameter()]
    [ValidateNotNullOrEmpty()]
    [string] $TagDefinitionPath = 'docs/blog/tags.yml',

    [Parameter()]
    [ValidateNotNullOrEmpty()]
    [string] $TemplatePath = 'docs/blog/_post-template.md'
)

Set-StrictMode -Version 3.0
$ErrorActionPreference = 'Stop'

$output = [IO.Path]::GetFullPath($OutputPath)
$tagDefinitions = [IO.Path]::GetFullPath($TagDefinitionPath)
$template = [IO.Path]::GetFullPath($TemplatePath)

if (-not (Test-Path -LiteralPath $output -PathType Container)) {
    throw "Documentation artifact directory not found: '$output'."
}

if (-not (Test-Path -LiteralPath $tagDefinitions -PathType Leaf)) {
    throw "Blog tag definitions not found: '$tagDefinitions'."
}

if (-not (Test-Path -LiteralPath $template -PathType Leaf)) {
    throw "Blog post template not found: '$template'."
}

function Assert-ArtifactFile {
    param (
        [Parameter(Mandatory)]
        [string] $RelativePath
    )

    $fullPath = Join-Path $output $RelativePath
    if (-not (Test-Path -LiteralPath $fullPath -PathType Leaf)) {
        throw "Expected documentation artifact file was not generated: '$RelativePath'."
    }
}

function Get-ArtifactContent {
    param (
        [Parameter(Mandatory)]
        [string] $RelativePath
    )

    $fullPath = Join-Path $output $RelativePath
    return Get-Content -LiteralPath $fullPath -Raw
}

function Assert-Content {
    param (
        [Parameter(Mandatory)]
        [string] $Content,

        [Parameter(Mandatory)]
        [string[]] $ExpectedText,

        [Parameter(Mandatory)]
        [string] $Label
    )

    foreach ($text in $ExpectedText) {
        if (-not $Content.Contains($text)) {
            throw "Expected $Label to contain '$text'."
        }
    }
}

function Assert-ArtifactContent {
    param (
        [Parameter(Mandatory)]
        [string] $RelativePath,

        [Parameter(Mandatory)]
        [string[]] $ExpectedText
    )

    $content = Get-ArtifactContent -RelativePath $RelativePath
    Assert-Content -Content $content -ExpectedText $ExpectedText -Label "documentation artifact '$RelativePath'"
}

function Assert-XmlValue {
    param (
        [Parameter(Mandatory)]
        [xml] $Document,

        [Parameter(Mandatory)]
        [string] $XPath,

        [Parameter(Mandatory)]
        [string] $ExpectedValue,

        [Parameter(Mandatory)]
        [string] $Label
    )

    $namespaces = [Xml.XmlNamespaceManager]::new($Document.NameTable)
    $namespaces.AddNamespace('atom', 'http://www.w3.org/2005/Atom')
    $nodes = @($Document.SelectNodes($XPath, $namespaces))
    if ($nodes.Count -ne 1 -or $nodes[0].get_InnerText() -cne $ExpectedValue) {
        throw "Expected $Label at '$XPath' to be exactly '$ExpectedValue' (one node)."
    }
}

# Line-based extraction with optional trailing YAML comments. A tag entry
# this cannot read fails the key/permalink count check below rather than
# being skipped silently.
$tagLines = @(Get-Content -LiteralPath $tagDefinitions)
$tagKeys = @(
    foreach ($line in $tagLines) {
        if ($line -cmatch '^([a-z0-9][a-z0-9-]*):\s*(?:#.*)?$') {
            $Matches[1]
        }
    }
)
$tagPermalinks = @(
    foreach ($line in $tagLines) {
        if ($line -cmatch '^\s+permalink:\s+[''"]?/?([a-z0-9][a-z0-9-]*)[''"]?\s*(?:#.*)?$') {
            $Matches[1]
        }
    }
)

if ($tagKeys.Count -eq 0) {
    throw "No tag keys were found in '$TagDefinitionPath'."
}

if ($tagKeys.Count -ne $tagPermalinks.Count) {
    throw "Every tag in '$TagDefinitionPath' must declare one simple permalink."
}

$duplicateKeys = @($tagKeys | Group-Object | Where-Object Count -gt 1)
if ($duplicateKeys.Count -gt 0) {
    throw "Duplicate blog tag key: '$($duplicateKeys[0].Name)'."
}

$duplicatePermalinks = @($tagPermalinks | Group-Object | Where-Object Count -gt 1)
if ($duplicatePermalinks.Count -gt 0) {
    throw "Duplicate blog tag permalink: '$($duplicatePermalinks[0].Name)'."
}

$requiredRoutes = @(
    'journal/index.html',
    'chronicles/index.html',
    'projects/index.html',
    'series/discount-store-marcus-aurelius/index.html',
    'series/vehicle-history/index.html',
    'series/well-why-not/index.html',
    'index.html'
    'welcome/index.html'
    'ai-assisted-engineering-workflow/index.html'
    'docs/index.html'
    'blog/index.html'
    'blog/welcome/index.html'
    'archive/index.html'
    'tags/index.html'
    'series/lucifer-chronicles/index.html'
    'series/ai-assisted-engineering/index.html'
    'series/building-the-blog/index.html'
    'series/docker/index.html'
    'series/state-of-dev/index.html'
    'projects/game-engine/index.html'
    'about/index.html'
)

foreach ($route in $requiredRoutes) {
    Assert-ArtifactFile -RelativePath $route
}

# The custom Navbar is server-rendered into every route. Assert its canonical
# identity and the two navigation groups on representative blog, hub and docs
# pages so a Docusaurus theme upgrade cannot silently restore the default bar.
$mastheadRequiredText = @(
    'class="mh-masthead"',
    'class="mh-rule"',
    'aria-label="SubZeroDev sites"',
    '>SubZeroDev Journal</a>',
    'Professional uncertainty since 2026.',
    'Well… Why not?',
    'https://subzerodev.com/',
    '>SubZeroDev.com<',
    'https://blog.subzerodev.com/',
    'https://portfolio.subzerodev.com/',
    '>Portfolio<',
    '>Home</a>',
    '>Journal</a>',
    '>Topics</a>',
    '>Chronicles</a>',
    '>Narratives</a>',
    '>About</a>',
    '>Docs</a>'
)

# The shared HR must remain an apex-style one-pixel border rather than the
# generic Infima HR with a low-contrast border and a colored background.
# Verify the actual stylesheet referenced by the generated homepage. The
# minifier spells a transparent background according to the builder's browser
# targets; `initial` is the same value, because a background starts transparent.
$mastheadHomeHtml = Get-ArtifactContent -RelativePath 'index.html'
$mastheadStylesheet = [regex]::Match($mastheadHomeHtml, '<link\b(?=[^>]*\brel="stylesheet")[^>]*\bhref="/(assets/css/styles\.[^"]+\.css)"')
if (-not $mastheadStylesheet.Success) {
    throw 'The homepage is missing its generated stylesheet.'
}
$mastheadCss = Get-ArtifactContent -RelativePath $mastheadStylesheet.Groups[1].Value
$ruleStyle = [regex]::Match($mastheadCss, '\.mh-masthead\s+\.mh-rule\s*\{([^{}]+)\}')
if (-not $ruleStyle.Success -or
    $ruleStyle.Groups[1].Value -notmatch '(?:^|;)\s*height\s*:\s*0(?:px)?\s*(?:;|$)' -or
    $ruleStyle.Groups[1].Value -notmatch '(?:^|;)\s*background(?:-color)?\s*:\s*(?:transparent|initial|#0000|#00000000|rgba\(0,\s*0,\s*0,\s*0\))\s*(?:;|$)' -or
    $mastheadCss -notmatch '--mh-color-rule\s*:\s*color-mix\(\s*in srgb\s*,\s*var\(--mh-color-text\)\s+75%\s*,\s*var\(--mh-color-background\)\s*\)') {
    throw "The masthead HR must use the same high-contrast border as the apex site. Found: '$($ruleStyle.Value)'."
}

$representativeRoutes = @('index.html', 'lucifer-discovers-recursive-bureaucracy/index.html', 'about/index.html', 'docs/index.html')

# The footer bar mirrors the masthead's sibling sites, plus Home, on the same
# representative routes, so a Docusaurus theme upgrade or a reverted config
# edit cannot silently collapse it back to its previous empty state. Checked
# against the <footer> element's own markup, not the whole page -- the sibling
# links are also required page-wide by $mastheadRequiredText, so a page-wide
# check here couldn't tell a correctly-populated footer from an empty one.
$footerLinkText = @(
    'https://subzerodev.com/',
    '>SubZeroDev.com<',
    '>GitHub<',
    'https://github.com/The-Running-Dev?tab=repositories',
    'https://portfolio.subzerodev.com/'
)

# Match the destination and label on the same anchor, within each landmark.
# The front page is linked as Home; the sibling-site groups must not point back
# at this site under its old Journal or Blog labels.
$homeLinkPattern = '<a\b[^>]*\bhref="/"[^>]*>Home(?=<)'
$selfLinkPattern = '<a\b[^>]*\bhref="https://blog\.subzerodev\.com/"[^>]*>(Journal|Blog)(?=<)'
# The masthead's ecosystem row is the shared package's SubZeroDev preset, which
# lists this site as Journal and marks it current; only the footer must avoid it.
$mastheadSelfLinkPattern = '<a\b(?=[^>]*\bhref="https://blog\.subzerodev\.com/")(?=[^>]*\baria-current="page")[^>]*>Journal(?=<)'

foreach ($route in $representativeRoutes) {
    $content = Get-ArtifactContent -RelativePath $route

    if ($content -cnotmatch '<title\b[^>]*>[^<]*SubZeroDev Journal</title>') {
        throw "Expected documentation artifact '$route' to use the SubZeroDev Journal page title."
    }
    if ($content -notmatch '(?s)<header\b[^>]*\bmh-masthead\b[^>]*>(.*?)</header>') {
        throw "Expected documentation artifact '$route' to contain the site masthead."
    }
    $masthead = $Matches[0]
    Assert-Content -Content $masthead -ExpectedText $mastheadRequiredText -Label "documentation artifact '$route' masthead"
    if ($masthead -cnotmatch $homeLinkPattern) {
        throw "Expected documentation artifact '$route' masthead to link to the front page as Home."
    }
    if ($masthead -cnotmatch $mastheadSelfLinkPattern) {
        throw "Expected documentation artifact '$route' masthead to mark Journal as the current site."
    }

    # Blog list pages also render a per-article <footer> (post tags), which a
    # bare <footer>...</footer> match would find first. `theme-layout-footer`
    # is the class @docusaurus/theme-classic puts only on the site-wide
    # footer landmark, so anchor on that instead.
    if ($content -notmatch '(?s)<footer\b[^>]*\btheme-layout-footer\b[^>]*>(.*?)</footer>') {
        throw "Expected documentation artifact '$route' to contain the site footer (class ``theme-layout-footer``)."
    }
    $footer = $Matches[1]
    Assert-Content -Content $footer -ExpectedText $footerLinkText -Label "documentation artifact '$route' footer"
    if ($footer -cnotmatch $homeLinkPattern -or $footer -cmatch $selfLinkPattern) {
        throw "Expected documentation artifact '$route' footer to link to the front page as Home."
    }
}

# Display names must not move the root index, published posts or compatibility
# redirects. Check canonical metadata separately from links in article content.
foreach ($path in @('', 'welcome', 'ai-assisted-engineering-workflow')) {
    $route = if ($path) { "$path/index.html" } else { 'index.html' }
    $content = Get-ArtifactContent -RelativePath $route
    $canonicalUrl = [regex]::Escape("https://blog.subzerodev.com/$path")
    if ($content -notmatch "<link\b(?=[^>]*\brel=`"canonical`")(?=[^>]*\bhref=`"$canonicalUrl`")") {
        throw "Expected documentation artifact '$route' to retain its canonical URL."
    }
}
Assert-ArtifactContent -RelativePath 'blog/index.html' -ExpectedText @('content="0;url=/"')
Assert-ArtifactContent -RelativePath 'blog/welcome/index.html' -ExpectedText @('content="0;url=/welcome/"')
Assert-ArtifactContent -RelativePath 'index.html' -ExpectedText @(
    'href="/rss.xml" title="SubZeroDev Journal RSS Feed"',
    'href="/atom.xml" title="SubZeroDev Journal Atom Feed"'
)

# Discovery must render useful content without JavaScript as well.
Assert-ArtifactContent -RelativePath 'index.html' -ExpectedText @('Life, software, and everything in between.', 'Latest Posts', 'Stories and Life', 'Software and Projects', 'Follow a Chronicle', 'New Here?', 'Browse by Topic')
Assert-ArtifactContent -RelativePath 'journal/index.html' -ExpectedText @('Find an entry', 'Archive by year', 'entries')

# The home page must be the chronological prefix of the complete public
# Journal. Compare the rendered entry links, not topic labels or fixtures
# tied to particular posts, so a busy topic cannot suppress a new entry.
function Get-JournalEntryHrefs {
    param ([Parameter(Mandatory)][string] $Html)

    foreach ($entry in [regex]::Matches($Html, '(?s)<article\b(?=[^>]*\bclass="journal-entry")[^>]*>.*?</article>')) {
        $link = [regex]::Match($entry.Value, '<h3\b[^>]*>\s*<a\b[^>]*\bhref="([^"]+)"')
        if (-not $link.Success) {
            throw 'A Journal entry is missing its title link.'
        }
        $link.Groups[1].Value
    }
}

$homeHtml = Get-ArtifactContent -RelativePath 'index.html'
$latestSection = [regex]::Match($homeHtml, '(?s)<section\b(?=[^>]*\baria-labelledby="latest-title")[^>]*>.*?</section>')
if (-not $latestSection.Success) {
    throw 'The home page is missing its Latest Posts section.'
}
if ($latestSection.Value -cnotmatch '<a\b[^>]*\bhref="/journal/"[^>]*>All entries</a>') {
    throw 'The home page Latest Posts section must link to the complete Journal.'
}
$journalLinks = @(Get-JournalEntryHrefs -Html (Get-ArtifactContent -RelativePath 'journal/index.html'))
$expectedLatest = @($journalLinks | Select-Object -First 5)
$actualLatest = @(Get-JournalEntryHrefs -Html $latestSection.Value)
if ($expectedLatest.Count -eq 0 -or $actualLatest.Count -ne $expectedLatest.Count) {
    throw "Expected $($expectedLatest.Count) chronological posts on the home page; found $($actualLatest.Count)."
}
for ($index = 0; $index -lt $expectedLatest.Count; $index++) {
    if ($actualLatest[$index] -cne $expectedLatest[$index]) {
        throw "Home entry $($index + 1) must be '$($expectedLatest[$index])', not '$($actualLatest[$index])'."
    }
}
# Restore the editorial streams below the latest feed, without re-listing
# its entries or allowing the streams to affect the chronological prefix.
$streamSpecs = @(
    @{ Id = 'stories-title'; Query = 'stories'; Label = 'All stories' }
    @{ Id = 'software-title'; Query = 'software'; Label = 'All software' }
)
$previousSectionEnd = $latestSection.Index + $latestSection.Length
$listedHrefs = @($actualLatest)
foreach ($streamSpec in $streamSpecs) {
    $streamSection = [regex]::Match($homeHtml, '(?s)<section\b(?=[^>]*\baria-labelledby="' + $streamSpec.Id + '")[^>]*>.*?</section>')
    if (-not $streamSection.Success -or $streamSection.Index -lt $previousSectionEnd) {
        throw "The '$($streamSpec.Id)' section must follow the latest posts in the home layout."
    }
    $streamLinkPattern = '<a\b[^>]*\bhref="/journal/\?stream=' + $streamSpec.Query + '"[^>]*>' + $streamSpec.Label + '</a>'
    if ($streamSection.Value -cnotmatch $streamLinkPattern) {
        throw "The '$($streamSpec.Id)' section must link to its filtered Journal."
    }
    $streamHrefs = @(Get-JournalEntryHrefs -Html $streamSection.Value)
    if ($streamHrefs.Count -gt 4) {
        throw "The '$($streamSpec.Id)' section must show at most four entries."
    }
    foreach ($href in $streamHrefs) {
        if ($listedHrefs -ccontains $href -or $journalLinks -cnotcontains $href) {
            throw "Invalid or repeated home stream entry: '$href'."
        }
        $listedHrefs += $href
    }
    $previousSectionEnd = $streamSection.Index + $streamSection.Length
}
$chroniclesSection = [regex]::Match($homeHtml, '<section\b(?=[^>]*\baria-labelledby="chronicles-title")[^>]*>')
if (-not $chroniclesSection.Success -or $chroniclesSection.Index -lt $previousSectionEnd) {
    throw 'The restored home streams must precede the Chronicle discovery section.'
}
Assert-ArtifactContent -RelativePath 'chronicles/index.html' -ExpectedText @('Discount Store Marcus Aurelius', 'Vehicle History', 'Lucifer Chronicles')
Assert-ArtifactContent -RelativePath 'projects/index.html' -ExpectedText @('Game Engine', 'Neo')
Assert-ArtifactContent -RelativePath 'tags/index.html' -ExpectedText @('Software &amp; Systems', 'People &amp; Relationships', 'Thinking &amp; Identity', 'Everyday Life', 'Places &amp; Society')
$discoveryConfig = Get-Content -LiteralPath 'docs/journal.config.json' -Raw | ConvertFrom-Json
foreach ($legacy in $discoveryConfig.legacyTopics) {
    Assert-ArtifactFile -RelativePath "tags/$($legacy.key)/index.html"
    if ($legacy.PSObject.Properties.Name -contains 'target') {
        Assert-ArtifactContent -RelativePath "tags/$($legacy.key)/index.html" -ExpectedText @("content=`"0;url=$($legacy.target)`"")
    }
}

foreach ($permalink in $tagPermalinks) {
    Assert-ArtifactFile -RelativePath "tags/$permalink/index.html"
}

# A leaked template would be routed by its front matter slug, not its
# filename, so derive the route to assert absent from the template itself.
$templateSlugLine = @(Get-Content -LiteralPath $template) -cmatch '^slug:\s*\S'
if ($templateSlugLine.Count -ne 1) {
    throw "Expected exactly one slug in '$TemplatePath'."
}

$templateSlug = ($templateSlugLine[0] -replace '^slug:\s*', '').Trim().Trim('''"').TrimStart('/')
foreach ($leakedRoute in @("$templateSlug/index.html", '_post-template/index.html')) {
    $unexpectedTemplateRoute = Join-Path $output $leakedRoute
    if (Test-Path -LiteralPath $unexpectedTemplateRoute) {
        throw "The authoring template was emitted as a public blog route: '$leakedRoute'."
    }
}

foreach ($feedPath in @('rss.xml', 'atom.xml')) {
    Assert-ArtifactFile -RelativePath $feedPath
    $feedFile = Join-Path $output $feedPath

    try {
        [xml] $feed = Get-Content -LiteralPath $feedFile -Raw
    }
    catch {
        throw "Feed '$feedPath' is not valid XML: $($_.Exception.Message)"
    }

    if ($feedPath -eq 'rss.xml') {
        Assert-XmlValue -Document $feed -XPath '/rss/channel/title' -ExpectedValue 'SubZeroDev Journal' -Label $feedPath
        Assert-XmlValue -Document $feed -XPath '/rss/channel/link' -ExpectedValue 'https://blog.subzerodev.com/' -Label $feedPath
        Assert-XmlValue -Document $feed -XPath '/rss/channel/item[link="https://blog.subzerodev.com/ai-assisted-engineering-workflow"]/guid' -ExpectedValue 'https://blog.subzerodev.com/ai-assisted-engineering-workflow' -Label $feedPath
    }
    else {
        Assert-XmlValue -Document $feed -XPath '/atom:feed/atom:title' -ExpectedValue 'SubZeroDev Journal' -Label $feedPath
        Assert-XmlValue -Document $feed -XPath '/atom:feed/atom:id' -ExpectedValue 'https://blog.subzerodev.com/' -Label $feedPath
        Assert-XmlValue -Document $feed -XPath '/atom:feed/atom:link[@rel="alternate"]/@href' -ExpectedValue 'https://blog.subzerodev.com/' -Label $feedPath
        Assert-XmlValue -Document $feed -XPath '/atom:feed/atom:entry[atom:id="https://blog.subzerodev.com/ai-assisted-engineering-workflow"]/atom:link/@href' -ExpectedValue 'https://blog.subzerodev.com/ai-assisted-engineering-workflow' -Label $feedPath
    }

    $feedText = $feed.OuterXml
    if (-not $feedText.Contains('https://blog.subzerodev.com/')) {
        throw "Feed '$feedPath' does not contain the canonical site URL."
    }
    if (-not $feedText.Contains('/ai-assisted-engineering-workflow')) {
        throw "Feed '$feedPath' does not contain the current workflow post."
    }
}

# The MCP content bundle holds what the site publishes: every post in the complete
# feed is a document, unless its page says noindex, and every document is a built page.
$bundleManifest = 'mcp-content/v1/manifest.json'
Assert-ArtifactFile -RelativePath $bundleManifest
$documentUrls = @((Get-ArtifactContent -RelativePath $bundleManifest | ConvertFrom-Json).documents.canonicalUrl)
[xml] $rss = Get-ArtifactContent -RelativePath 'rss.xml'
foreach ($link in $rss.SelectNodes('/rss/channel/item/link')) {
    if ($documentUrls -cnotcontains $link.InnerText) {
        # The plugin leaves a noindex page out, but the feed still lists the post.
        $route = [Uri]::UnescapeDataString(([Uri] $link.InnerText).AbsolutePath).Trim('/')
        $robots = [regex]::Matches((Get-ArtifactContent -RelativePath "$route/index.html"), '(?i)<meta\b[^>]*>').Value |
            Where-Object { $_ -match '\bname=["'']?robots\b' -and $_ -match '\b(noindex|none)\b' }
        if ($robots) { continue }

        throw "The MCP content bundle is missing the published post '$($link.InnerText)'."
    }
}
foreach ($documentUrl in $documentUrls) {
    $route = [Uri]::UnescapeDataString(([Uri] $documentUrl).AbsolutePath).Trim('/')
    Assert-ArtifactFile -RelativePath $(if ($route) { "$route/index.html" } else { 'index.html' })
}

Write-Host (
    "Documentation artifact checks passed: $($requiredRoutes.Count) core routes, " +
    "$($tagPermalinks.Count) tag routes, 2 feeds, and $($documentUrls.Count) MCP documents."
) -ForegroundColor Green
