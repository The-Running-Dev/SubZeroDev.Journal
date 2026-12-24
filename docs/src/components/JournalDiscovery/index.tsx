import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import { usePluginData } from '@docusaurus/useGlobalData';

export interface Entry {
  title: string;
  description: string;
  href: string;
  slug: string;
  date: string;
  tagKeys: string[];
  stream: 'stories' | 'software';
  label: string;
  tags: Array<{ label: string; permalink: string }>;
}

interface Topic { key: string; label: string; permalink: string; description: string; count: number }
interface Chronicle { id: string; title: string; href: string; description: string; start: string; stream: 'stories' | 'software' }
interface DiscoveryData {
  posts: Entry[];
  topicGroups: Array<{ title: string; topics: Topic[] }>;
  otherTopics: Topic[];
  collections: Chronicle[];
  featuredCollections: Chronicle[];
  latestStateOfDev: Entry | null;
  collectionTags: Record<string, string>;
  startingPoints: Entry[];
}

export function useJournal(): DiscoveryData {
  return usePluginData('journal-discovery') as unknown as DiscoveryData;
}

export function Page({ title, description, children }: { title: string; description: string; children: React.ReactNode }): React.JSX.Element {
  return (
    <Layout title={title} description={description}>
      <main className="journal-discovery container margin-vert--xl">
        <header className="journal-discovery__intro">
          <h1>{title}</h1>
          <p>{description}</p>
        </header>
        {children}
      </main>
    </Layout>
  );
}

function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));
}

export function EntryList({ entries, dates = false }: { entries: Entry[]; dates?: boolean }): React.JSX.Element {
  return (
    <div className="journal-entries">
      {entries.map((entry) => (
        <article className="journal-entry" key={entry.href}>
          {dates && <time dateTime={entry.date}>{formatDate(entry.date)}{entry.label && <> · {entry.label}</>}</time>}
          <h3><Link to={entry.href}>{entry.title}</Link></h3>
          <p>{entry.description}</p>
        </article>
      ))}
    </div>
  );
}

function Stream({ id, title, entries, all, children }: { id: string; title: string; entries: Entry[]; all: { to: string; label: string }; children?: React.ReactNode }): React.JSX.Element {
  return (
    <section aria-labelledby={id}>
      <div className="journal-section-heading"><h2 id={id}>{title}</h2><Link to={all.to}>{all.label}</Link></div>
      <EntryList entries={entries} dates />
      {children}
    </section>
  );
}

export function Home(): React.JSX.Element {
  const { posts, startingPoints, featuredCollections, topicGroups, latestStateOfDev } = useJournal();
  // Discovery already orders all public posts by publication date, then slug.
  // Keep the same chronological prefix as the complete Journal index.
  const latest = posts.slice(0, 5);
  const rest = posts.slice(latest.length);
  const stories = rest.filter((post) => post.stream === 'stories').slice(0, 4);
  // Diversity is only for the secondary software column, never the latest feed.
  const seen = new Set<string>();
  const software = rest.filter((post) => {
    if (post.stream !== 'software' || seen.has(post.label)) return false;
    seen.add(post.label);
    return true;
  }).slice(0, 4);
  return (
    <Page title="Life, software, and everything in between." description="Stories, observations, and experiments. Some involve code. Others involve dogs, motorcycles, family, or Lucifer asking perfectly reasonable questions.">
      <section className="journal-latest" aria-labelledby="latest-title">
        <div className="journal-section-heading"><h2 id="latest-title">Latest Posts</h2><Link to="/journal/">All entries</Link></div>
        <EntryList entries={latest} dates />
      </section>
      <div className="journal-streams">
        <Stream id="stories-title" title="Stories and Life" entries={stories} all={{ to: '/journal/?stream=stories', label: 'All stories' }} />
        <Stream id="software-title" title="Software and Projects" entries={software} all={{ to: '/journal/?stream=software', label: 'All software' }}>
          {latestStateOfDev && <p className="journal-state-of-dev">This week: <Link to={latestStateOfDev.href}>{latestStateOfDev.title}</Link></p>}
        </Stream>
      </div>
      <section className="journal-band" aria-labelledby="chronicles-title">
        <div className="journal-section-heading"><h2 id="chronicles-title">Follow a Chronicle</h2><Link to="/chronicles/">All Chronicles</Link></div>
        <div className="journal-chronicle-row">
          {featuredCollections.map((collection) => (
            <article key={collection.id}><h3><Link to={collection.href}>{collection.title}</Link></h3><p>{collection.description}</p></article>
          ))}
        </div>
      </section>
      <section className="journal-band" aria-labelledby="new-title">
        <div className="journal-section-heading"><h2 id="new-title">New Here?</h2><Link to="/about/">More about me</Link></div>
        <div className="journal-chronicle-row">
          {startingPoints.map((entry) => (
            <article key={entry.href}><h3><Link to={entry.href}>{entry.title}</Link></h3><p>{entry.description}</p></article>
          ))}
        </div>
      </section>
      <section className="journal-band" aria-labelledby="topics-title">
        <div className="journal-section-heading"><h2 id="topics-title">Browse by Topic</h2><Link to="/tags/">All topics</Link></div>
        <p className="journal-topic-links">{topicGroups.map((group) => <Link key={group.title} to="/tags/">{group.title}</Link>)}</p>
      </section>
    </Page>
  );
}

export function Chronicles(): React.JSX.Element {
  const { collections } = useJournal();
  const groups: Array<{ title: string; stream: 'stories' | 'software' }> = [
    { title: 'Stories and life', stream: 'stories' },
    { title: 'Software and projects', stream: 'software' }
  ];
  return (
    <Page title="Chronicles" description="Connected entries, collected into reading paths. Follow a recurring voice, a long-running experiment, or a story that takes more than one entry to tell.">
      {groups.map((group) => (
        <section className="journal-chronicle-group" key={group.stream} aria-labelledby={`chronicles-${group.stream}`}>
          <h2 id={`chronicles-${group.stream}`}>{group.title}</h2>
          <div className="journal-collections">
            {collections.filter((collection) => collection.stream === group.stream).map((collection) => (
              <article key={collection.id}>
                <h3><Link to={collection.href}>{collection.title}</Link></h3>
                <p>{collection.description}</p>
                <div className="journal-actions"><Link to={collection.href}>Explore the Chronicle</Link><Link to={'/' + collection.start + '/'}>Start reading</Link></div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </Page>
  );
}

export function Projects(): React.JSX.Element {
  return (
    <Page title="Narratives" description="Things being built, and the journal entries behind them. Each project has its own starting point and a trail of decisions, experiments, and occasional escalation.">
      <div className="journal-collections">
        <article><h2><Link to="/projects/game-engine/">Game Engine</Link></h2><p>Reusable game systems, an expanding engine, and the Lucifer Chronicles game concept that emerged along the way.</p><Link to="/projects/game-engine/">Explore the project</Link></article>
        <article><h2><Link to="/the-absurd-adventures-of-neo/">The Absurd Adventures of Neo</Link></h2><p>A creative project brief: premise, character, and the world around Neo.</p><Link to="/the-absurd-adventures-of-neo/">Read the project brief</Link></article>
      </div>
      <section className="journal-follow-on"><h2>The publishing experiment</h2><p>The journal itself has a development story, collected in <Link to="/series/building-the-blog/">Building the Journal</Link>.</p></section>
    </Page>
  );
}
