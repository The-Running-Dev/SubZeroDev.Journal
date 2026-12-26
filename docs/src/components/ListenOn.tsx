import React, { useEffect, useState } from 'react';

const feed = 'https://podcasts.subzerodev.com/blog/feed.xml';
const listings = 'https://podcasts.subzerodev.com/blog/listings.json';

interface Listing { platform: string; name: string; url: string; episodes?: Record<string, string> }

// The podcast publisher writes listings.json and names only directories where the show is verifiably listed, so no
// directory address is written here. The feed is always offered, also when the file cannot be read.
export default function ListenOn({ post }: { post: string }): React.JSX.Element {
  const [links, setLinks] = useState<Listing[]>([]);

  useEffect(() => {
    let current = true;
    fetch(listings)
      .then((reply) => (reply.ok ? reply.json() : Promise.reject(new Error(String(reply.status)))))
      .then((body) => {
        if (current && Array.isArray(body?.links)) {
          setLinks(body.links.filter((link: Listing) => String(link?.url).startsWith('https://')));
        }
      })
      .catch(() => { /* The feed link is enough. */ });
    return () => { current = false; };
  }, []);

  return <div className="journal-post-links">
    <div><b>Podcast:</b><ul>
      {links.map((link) => {
        const episode = link.episodes?.[post];
        const href = episode?.startsWith('https://') ? episode : link.url;
        return <li key={link.platform}><a href={href} target="_blank" rel="noopener noreferrer">{link.name}</a></li>;
      })}
      <li><a href={feed} target="_blank" rel="noopener noreferrer">RSS</a></li>
    </ul></div>
  </div>;
}
