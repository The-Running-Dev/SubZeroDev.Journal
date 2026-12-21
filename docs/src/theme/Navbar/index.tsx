import React, { type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import NavbarContent from '@theme/Navbar/Content';
import NavbarLayout from '@theme/Navbar/Layout';
import { Masthead, type LinkComponent } from 'subzerodev-platform-ui-masthead/react';
import { ecosystem, ecosystemLabel } from 'subzerodev-platform-ui-masthead/presets/subzerodev';
import 'subzerodev-platform-ui-masthead/masthead.css';
import 'subzerodev-platform-ui-masthead/presets/subzerodev.css';
import ReadingControls from './ReadingControls';

/**
 * Replacing swizzle: the masthead markup, styles and ecosystem row come from
 * the shared `subzerodev-platform-ui-masthead` package. This file owns only
 * the Journal's content and its two slots: the reading controls (aside) and
 * the Docusaurus navbar, whose own mobile drawer and search stay intact (nav).
 */
const docusaurusLink: LinkComponent = ({ className, href, 'aria-current': current, children }) => (
  <Link className={className} href={href} aria-current={current}>
    {children}
  </Link>
);

const journalEcosystem = ecosystem.map((entry) => ({ ...entry, current: entry.label === 'Journal' }));

export default function Navbar(): ReactNode {
  return (
    <Masthead
      brand={{ text: 'SubZeroDev Journal', href: '/' }}
      meta="Professional uncertainty since 2026."
      slogan="Well… Why not?"
      ecosystem={journalEcosystem}
      labels={{ ecosystem: ecosystemLabel }}
      linkAs={docusaurusLink}
      aside={<ReadingControls />}
      nav={
        <NavbarLayout>
          <NavbarContent />
        </NavbarLayout>
      }
    />
  );
}
