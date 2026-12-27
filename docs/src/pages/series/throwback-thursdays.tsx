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
          label: 'Exhibit 005',
          title: 'Three Cats, Nine Stages, and a Probation Period',
          description:
            'A 2019 probation exercise becomes a distributed architecture for three cats, and lays the groundwork for an enterprise deployment pipeline.',
          href: '/three-cats-nine-stages-and-a-probation-period/'
        },
        {
          label: 'Exhibit 006',
          title: 'You Have Sixty Minutes',
          description:
            "A timed 2019 Derivco interview exercise becomes a recursive menu, three .NET projects, and a retrospective on artificial coding deadlines.",
          href: '/you-have-sixty-minutes/'
        },
        {
          label: 'Exhibit 007',
          title: "They Didn't Even Ask for a Fucking UI",
          description:
            'A 2025 interview exercise becomes a .NET API, an unsolicited Angular UI, and a dog still making appearances nearly two years later.',
          href: '/they-didnt-even-ask-for-a-fucking-ui/'
        },
        {
          label: 'Exhibit 008',
          title: 'The Inadmissible Evidence of Competence',
          description:
            'A commercial network-assurance application becomes the evidence of competence that disqualified its author from a UK advertising agency interview.',
          href: '/the-inadmissible-evidence-of-competence/'
        },
        {
          label: 'Exhibit 009',
          title: 'All This, Just to Recommend a Fucking Sweater',
          description:
            'A hand-built 2017 interview exercise becomes an AWS Lambda service, an Angular application, and an absurdly complete infrastructure for recommending clothes.',
          href: '/all-this-just-to-recommend-a-fucking-sweater/'
        },
        {
          label: 'Exhibit 010',
          title: 'The Ogre, a Kodak, and a Cat Named Lucky',
          description:
            'Six rediscovered photographs, a photography class at Alfred University around 1998, and the original prints I made by hand.',
          href: '/the-ogre-a-kodak-and-a-cat-named-lucky/'
        }
      ]}
    />
  );
}
