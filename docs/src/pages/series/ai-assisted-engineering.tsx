import React from 'react';
import ContentHub from '@site/src/components/ContentHub';

export default function AiAssistedEngineering(): React.JSX.Element {
  return (
    <ContentHub
      description="A practical record of the operating model behind SubZeroDev projects: roles, environments, delivery, measurement, and the limits that keep the system honest."
      eyebrow="Chronicle"
      title="AI-Assisted Engineering"
      entries={[
        {
          label: 'Start here',
          title: 'The AI-Assisted Software Engineering Workflow',
          description:
            'The living overview of the operating model, with links to each part of the full series.',
          href: '/ai-assisted-engineering-workflow/'
        },
        {
          label: 'Part 1',
          title: 'Roles and the End-to-End Workflow',
          description:
            'Which model or tool owns which job, and the nine stages from repository bootstrap to protocol extraction.',
          href: '/ai-workflow-roles-and-pipeline/'
        },
        {
          label: 'Part 2',
          title: 'Architecture, the Terraform Runner, and Publishing',
          description:
            'The two control layers behind external state, repository artifacts, and the content pipeline for this blog.',
          href: '/ai-workflow-architecture/'
        },
        {
          label: 'Part 3',
          title: 'Development Environments and Mobility',
          description:
            'Why execution stays local for now, how unfinished work moves between machines, and what portability requires.',
          href: '/ai-workflow-environments/'
        },
        {
          label: 'Part 4',
          title: 'Observations and Operating Limits',
          description:
            'The human role, practical concurrency limits, and dated observations about working with AI systems.',
          href: '/ai-workflow-observations-and-limits/'
        },
        {
          label: 'Part 5',
          title: 'Metrics to Track',
          description:
            'Delivery, quality, AI efficiency, and human load—plus the comparisons worth running.',
          href: '/ai-workflow-metrics/'
        },
        {
          label: 'Part 6',
          title: 'Current State, Roadmap, and Projects as Code',
          description:
            'What is proven, experimental, and planned as the workflow converges on its target model.',
          href: '/ai-workflow-state-and-roadmap/'
        },
        {
          label: 'In practice',
          title: 'Publishing This Blog from ChatGPT Work',
          description:
            'The client-to-pull-request workflow that turns a conversation into a reviewed blog post.',
          href: '/publishing-this-blog-from-chatgpt-work/'
        },
        {
          label: 'Field note',
          title: 'State of Dev – Week of July 27, 2026',
          description:
            'A snapshot of the workflow becoming an automation platform, told from the operator in the middle of it.',
          href: '/state-of-dev-week-of-july-27-2026/'
        },
        {
          label: 'Journal',
          title: "Hannibal Doesn't Need to Know Everything",
          description: "On Derivco's A-Team, refusing the eight-hour sports-betting course, delegating specialist knowledge, and starting with the reusable abstraction.",
          href: '/hannibal-doesnt-need-to-know-everything/'
        },
        {
          title: "I Made Claude Code Shut the Fuck Up",
          description: "How I configured Claude Code to keep the engineering depth, cut the conversational garbage, control subagents, preserve context, and give me two-line completion reports.",
          href: "/i-made-claude-code-shut-the-fuck-up/",
          label: "In practice"
        },
        {
          title: "I Made Codex Shut the Fuck Up Too",
          description: "How I configured Codex to keep the engineering depth, shrink tool and skill overhead, control subagents, compact context, and stop turning every completion into a retrospective.",
          href: "/i-made-codex-shut-the-fuck-up-too/",
          label: "In practice"
        },
        {
          label: 'Journal',
          title: "I Didn't Plan Any of This",
          description: 'How a question about an old computer game turned into a game engine, and how developing with AI forced me to build an entirely new engineering methodology.',
          href: '/i-didnt-plan-any-of-this/'
        },
        {
          label: 'Journal',
          title: 'The Agentic Team Is the System',
          description: 'An extension of Patrick Farrell’s process-first approach to agentic teams, applied to software engineering, reusable capabilities, contracts, persistent context and verification.',
          href: '/the-agentic-team-is-the-system/'
        },
        {
          label: 'Journal',
          title: 'The Contamination Effect: I Just Wanted the Blog to Read Itself',
          description:
            'How podcast narration spread across independent applications, and why LLMs have changed which ideas are practical to implement.',
          href: '/the-contamination-effect/'
        },
        {
          label: 'In practice',
          title: "I Built My Own AI Workflow Infrastructure with n8n",
          description: "Two days of turning n8n into a local orchestration layer for durable AI jobs, human decisions and real software operations.",
          href: '/i-built-my-own-ai-workflow-infrastructure-with-n8n/'
        },
        {
          label: 'Journal',
          title: 'One Fucking Guy and a Worn-Out Keyboard',
          description: 'Twenty-six pull requests in two days, a website that looks like it has a company behind it, and the keyboard I barely use anymore.',
          href: '/one-fucking-guy-and-a-worn-out-keyboard/'
        },
        {
          label: 'Journal',
          title: 'Eleven Pull Requests Later, I Was Still the Coordinator',
          description: 'A real cross-repository trial of Claude Projects beta, the coordination it delivered, and the engineering controls still missing.',
          href: '/claude-projects-eleven-pull-requests-later/'
        },
      ]}
    />
  );
}
