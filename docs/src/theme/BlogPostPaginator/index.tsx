import React, { type ComponentProps } from 'react';
import Paginator from '@theme-original/BlogPostPaginator';
import { useLocation } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ListenOn from '../../components/ListenOn';

// The links to the next and earlier post are drawn only on a post's page, so the show's links go above them.
export default function PaginatorWrapper(props: ComponentProps<typeof Paginator>): React.JSX.Element {
  const { pathname } = useLocation();
  const { siteConfig } = useDocusaurusContext();
  return <>
    {/* The feed names an episode by its post's address, without a trailing slash. */}
    <ListenOn post={`${siteConfig.url}${pathname.replace(/\/$/, '')}`} />
    <Paginator {...props} />
  </>;
}
