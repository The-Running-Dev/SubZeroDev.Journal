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
        },
        {
          label: 'Exhibit 002',
          title: 'I Gave a Rock an Inheritance Hierarchy',
          description:
            'A hand-built 2019 Rock Paper Scissors Lizard Spock demo survives a 2026 architectural audit, two identical rocks, and an enterprise-grade spelling mistake.',
          href: '/i-gave-a-rock-an-inheritance-hierarchy/'
        },
        {
          label: 'Exhibit 003',
          title: 'Fifteen Patients, Two Repositories, Six Projects, and the FBI',
          description:
            'A hand-built 2019 NHS job exercise becomes two applications, six .NET projects, thirty-six tests, and a 2026 architectural audit of a 907-byte CSV file.',
          href: '/fifteen-patients-two-repositories-six-projects-and-the-fbi/'
        },
        {
          label: 'Exhibit 004',
          title: 'I Was Apparently Taking Too Long: The Ultimate Pipeline',
          description:
            'How the A-Team turned a probation-period YAML deployment demonstration into a collaborative delivery framework spanning 25 template entry points, hundreds of projects, and eighteen months of engineering.',
          href: '/i-was-apparently-taking-too-long-the-ultimate-pipeline/'
        }
      ]}
    />
  );
}
