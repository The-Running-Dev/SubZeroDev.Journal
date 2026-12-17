import React, { useEffect, useState, type ReactNode } from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import BlogSidebar from '@theme/BlogSidebar';
import { useLocation } from '@docusaurus/router';
import type { Props } from '@theme/BlogLayout';

const sidebarKey = 'journal-sidebar-open-v2';
const tocKey = 'journal-toc-open-v2';

function readFlag(key: string, fallback: boolean): boolean {
  try {
    const saved = localStorage.getItem(key);
    if (saved === 'true') return true;
    if (saved === 'false') return false;
  } catch { /* Layout preferences also work when browser storage is disabled. */ }
  return fallback;
}

function saveFlag(key: string, value: boolean): void {
  try { localStorage.setItem(key, String(value)); } catch { /* Session-only preference. */ }
}

// Post pages give the article the width. Focus mode (header button, on by default) collapses
// Recent and Contents; the bar above the post still opens either one without leaving Focus.
// With Focus off both columns show, and the bar hides or shows each.
export default function BlogLayout(props: Props): ReactNode {
  const { sidebar, toc, children, ...layoutProps } = props;
  const hasSidebar = Boolean(sidebar && sidebar.items.length > 0);
  const { pathname } = useLocation();
  // Blog list, tag, archive and author pages are not posts; everything else under the blog is.
  const isPost = !/^\/(page\/|tags(\/|$)|archive|authors|$)/.test(pathname);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [tocOpen, setTocOpen] = useState(true);
  const [focus, setFocus] = useState(false);
  const [opened, setOpened] = useState({ sidebar: false, toc: false });

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => { setFocus(root.dataset.journalFocus === 'on'); setOpened({ sidebar: false, toc: false }); };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['data-journal-focus'] });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    setSidebarOpen(readFlag(sidebarKey, true));
    setTocOpen(readFlag(tocKey, true));
  }, [isPost]);

  const focused = isPost && focus;
  const sidebarShown = focused ? opened.sidebar : sidebarOpen;
  const tocShown = focused ? opened.toc : tocOpen;

  function toggleSidebar(): void {
    if (focused) { setOpened((state) => ({ ...state, sidebar: !state.sidebar })); return; }
    setSidebarOpen((open) => { saveFlag(sidebarKey, !open); return !open; });
  }
  function toggleToc(): void {
    if (focused) { setOpened((state) => ({ ...state, toc: !state.toc })); return; }
    setTocOpen((open) => { saveFlag(tocKey, !open); return !open; });
  }

  const showSidebar = hasSidebar && sidebarShown;
  const showToc = Boolean(toc) && tocShown;

  return (
    <Layout {...layoutProps}>
      <div className="container margin-vert--lg">
        {isPost && (hasSidebar || toc) && (
          <div className="blog-columns-bar">
            {hasSidebar && (
              <button type="button" aria-expanded={sidebarShown} onClick={toggleSidebar}>
                {sidebarShown ? 'Hide' : 'Show'} Recent
              </button>
            )}
            {toc && (
              <button type="button" aria-expanded={tocShown} onClick={toggleToc}>
                {tocShown ? 'Hide' : 'Show'} Contents
              </button>
            )}
          </div>
        )}
        <div className="row" data-sidebar={showSidebar ? 'open' : 'closed'} data-toc={showToc ? 'open' : 'closed'}>
          {showSidebar && <BlogSidebar sidebar={sidebar} />}
          <main className={clsx('col', { 'col--7': showSidebar, 'col--9 col--offset-1': !showSidebar && !isPost, 'blog-main--wide': !showSidebar && isPost })}>
            {children}
          </main>
          {showToc && <div className="col col--2">{toc}</div>}
        </div>
      </div>
    </Layout>
  );
}
