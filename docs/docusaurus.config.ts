import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

/**
 * Local Docusaurus config — overrides the base image's default when this
 * directory is copied over /template (see ./Dockerfile). Content lives in
 * ./docs and ./blog; the sidebar is ./sidebar.ts.
 *
 * Site identity and route contract for the custom-domain deployment.
 */

// The sibling sites, shown at the top right of the masthead and mirrored in the
// footer -- one source list so an edit to a URL or label reaches both.
const ecosystemLinks: Array<{ href: string; label: string }> = [
  { href: 'https://subzerodev.com/', label: 'SubZeroDev.com' },
  { href: 'https://github.com/The-Running-Dev?tab=repositories', label: 'GitHub' },
  { href: 'https://portfolio.subzerodev.com/', label: 'Portfolio' }
];

const config: Config = {
  title: 'SubZeroDev Journal',
  tagline: 'Life, software, and the things that happen in between.',
  url: 'https://blog.subzerodev.com',
  customFields: { ecosystemLinks },
  baseUrl: '/',
  onBrokenLinks: 'throw',
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw'
    }
  },
  i18n: { defaultLocale: 'en', locales: ['en'] },
  plugins: ['./plugins/journal-discovery.cjs'],
  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        indexDocs: true,
        indexBlog: true,
        indexPages: true
      }
    ]
  ],
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebar.ts',
          routeBasePath: 'docs'
        },
        theme: {
          customCss: './src/css/custom.css'
        },
        blog: {
          path: 'blog',
          routeBasePath: '/',
          blogTitle: 'SubZeroDev Journal',
          blogDescription: 'Stories, observations, and experiments from life, software, and everything in between.',
          tags: 'tags.yml',
          blogListComponent: '@site/src/components/JournalHome.tsx',
          blogTagsListComponent: '@site/src/components/JournalDiscovery/Topics.tsx',
          onInlineTags: 'throw',
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**'
          ],
          feedOptions: {
            type: ['rss', 'atom'],
            title: 'SubZeroDev Journal',
            description: 'Stories, observations, and experiments from life, software, and everything in between.',
            copyright: `Copyright © ${new Date().getFullYear()} SubZeroDev`,
            language: 'en',
            // Docusaurus defaults this to the 20 most recent posts. A one-day
            // batch of new posts (like a content migration) can push an older
            // post past that cutoff even though it's still a live route --
            // unlimited keeps the feed a complete index rather than a
            // moving window that silently drops posts as the blog grows.
            limit: false
          },
          showReadingTime: true,
          blogSidebarCount: 20
        }
      } satisfies Preset.Options
    ]
  ],

  themeConfig: {
    mermaid: {
      options: {
        fontFamily: 'Verdana, Geneva, sans-serif',
        themeVariables: { lineColor: '#7c8797' },
        htmlLabels: false,
        flowchart: {
          htmlLabels: false,
          useMaxWidth: false,
          nodeSpacing: 42,
          rankSpacing: 36
        }
      }
    },
    navbar: {
      items: [
        { to: '/', position: 'left', label: 'Home', activeBaseRegex: '^/$' },
        { to: '/journal/', position: 'left', label: 'Journal', activeBaseRegex: '^/(journal|archive)/' },
        { to: '/chronicles/', position: 'left', label: 'Chronicles', activeBaseRegex: '^/(chronicles|series)/' },
        { to: '/tags/', position: 'left', label: 'Topics', activeBaseRegex: '^/tags/' },
        { to: '/projects/', position: 'left', label: 'Narratives', activeBaseRegex: '^/projects/' },
        { to: '/about/', position: 'left', label: 'About' },
        { type: 'docSidebar', sidebarId: 'docs', position: 'left', label: 'Docs' }
      ]
    },
    // Enable persisted theme choices; the Navbar/ColorModeToggle overlay
    // removes the duplicate control in favour of the masthead controls.
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: false
    },
    // Home plus the masthead's sibling sites, so both survive a scroll to the
    // bottom of a long post. No quote or copyright: apexFooterQuote is
    // apex-authored prose with no claim on this repository.
    footer: {
      style: 'dark',
      links: [{ to: '/', label: 'Home' }, ...ecosystemLinks]
    }
  } satisfies Preset.ThemeConfig
};

export default config;
