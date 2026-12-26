import React from 'react';
import Footer from '@theme-original/BlogPostItem/Footer';
import { useBlogPost } from '@docusaurus/plugin-content-blog/client';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ListenOn from '../../../components/ListenOn';

// A post's page also says where to listen to the show.
export default function FooterWrapper(): React.JSX.Element {
  const { metadata, isBlogPostPage } = useBlogPost();
  const { siteConfig } = useDocusaurusContext();
  return <>
    {/* The feed names an episode by its post's address, without a trailing slash. */}
    {isBlogPostPage && <ListenOn post={`${siteConfig.url}${metadata.permalink.replace(/\/$/, '')}`} />}
    <Footer />
  </>;
}
