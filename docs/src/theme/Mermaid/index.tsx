import React from 'react';
import OriginalMermaid from '@theme-original/Mermaid';
import type { Props } from '@theme/Mermaid';

export default function Mermaid(props: Props): React.JSX.Element {
  return (
    <figure className="journal-diagram">
      <figcaption>Scroll within the frame to see the full diagram.</figcaption>
      <div className="journal-diagram__viewport" role="region" aria-label="Diagram" tabIndex={0}>
        <OriginalMermaid {...props} />
      </div>
    </figure>
  );
}
