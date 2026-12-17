# SubZeroDev Journal

The source repository for the SubZeroDev Journal, a blog about life, software,
and everything in between, at [blog.subzerodev.com](https://blog.subzerodev.com/).

## Status

The site publishes the Journal's posts, Chronicles (curated reading paths),
Topics, and project narratives, with a searchable index, a reading layout, and
full-screen diagrams. This repository owns the content, project documentation,
the discovery and layout overlay, and the publishing configuration.

## Blog

Read the inaugural post at
[blog.subzerodev.com/welcome/](https://blog.subzerodev.com/welcome/).
For authoring guidance, see
[Writing Posts](https://blog.subzerodev.com/docs/writing-posts/).

## Documentation

Project documentation is published at
[blog.subzerodev.com/docs/](https://blog.subzerodev.com/docs/).

## Development

The documentation toolchain runs in Docker. To validate documentation:

```powershell
./build/Test-Documentation.ps1
```

To build the production site:

```powershell
./docs.ps1 -BuildOnly
```

To preview the site locally:

```powershell
./docs.ps1
```

### Publishing tools

[`tools/blog-mcp`](https://github.com/The-Running-Dev/SubZeroDev.Journal/tree/main/tools/blog-mcp)
exposes this repository's deterministic publishing steps — front-matter
validation, post authoring, tag and hub maintenance, and local git — as
callable MCP tools, so an agent no longer has to get them right by reading
prose alone.

## Repository boundary

This repository owns the public blog site, its authored project documentation,
and its GitHub Pages delivery workflow. Shared Docusaurus behavior comes from
the pinned
[Docusaurus Template](https://github.com/The-Running-Dev/Docusaurus-Template)
container rather than being copied into this repository.

The implementation plan is tracked in
[MILESTONES.md](https://github.com/The-Running-Dev/SubZeroDev.Journal/blob/main/MILESTONES.md).

## License

Licensed under the [MIT License](https://blog.subzerodev.com/docs/license/).
