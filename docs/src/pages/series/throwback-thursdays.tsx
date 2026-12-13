import React from 'react';
import ContentHub from '@site/src/components/ContentHub';

export default function ThrowbackThursdays(): React.JSX.Element {
  return (
    <ContentHub
      description="Historical absurdities, archaeological expeditions into old code, and stories that have had years to become even funnier. Published on Thursdays, except when they aren't."
      eyebrow="Chronicle"
      title="Throwback Thursdays"
      entries={[
        {
          label: 'Start here',
          title: 'Enterprise FizzBuzz: An Architectural Crime Committed in 2015',
          description:
            'Eleven years later, an architectural audit of a ten-line interview exercise turned into an enterprise application.',
          href: '/enterprise-fizzbuzz/'
        }
      ]}
    />
  );
}
