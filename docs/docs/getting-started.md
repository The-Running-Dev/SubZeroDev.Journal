---
title: Getting Started
sidebar_position: 2
---

# Getting Started

The SubZeroDev Journal repository holds the posts, the documentation, and the
Docusaurus overlay that publishes them at
[blog.subzerodev.com](https://blog.subzerodev.com/). There is no application
runtime to install: everything builds inside a container image.

## Prerequisites

- Git
- PowerShell 7 or later for the documentation gate
- Docker Desktop for previewing and building the production site

## Clone and Inspect

```powershell
git clone https://github.com/The-Running-Dev/SubZeroDev.Journal.git
Set-Location SubZeroDev.Journal
git status --short --branch
```

Read `AGENTS.md` before editing. It records the repository boundary, generated
files, validation commands, and pull-request policy.

## Validate the Documentation

```powershell
./build/Test-Documentation.ps1
```

The gate validates local Markdown links and anchors and repository terminology.

## Preview Locally

```powershell
./docs.ps1
```

The preview uses the immutable Docusaurus template image configured by the
repository and serves the site at `http://localhost:3000/`. Documentation lives
under `/docs/`; posts are served directly below the site root.

A change to `.tsx`, `.cjs`, `.json`, or `docusaurus.config.ts` needs the image
rebuilt and the preview restarted. Stylesheet edits reload in place.
