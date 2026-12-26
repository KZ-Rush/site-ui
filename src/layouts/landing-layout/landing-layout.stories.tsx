import type { Meta, StoryObj } from '@storybook/react-vite';
import { useId } from 'react';
import { expect, userEvent, within } from 'storybook/test';

import { VipLanding } from '../../../.storybook/examples/vip-landing';
import vipSource from '../../../.storybook/examples/vip-landing.tsx?raw';
import vipStyles from '../../../.storybook/examples/vip-landing.scss?raw';
import { ActionGroup } from '../../components/action-group';
import { Link } from '../../components/link';
import {
  LandingLayout,
  LandingLayoutFooter,
  LandingLayoutHeader,
  LandingLayoutHero,
  LandingLayoutSection,
  type LandingLayoutSectionProps,
} from './landing-layout';

type PreviewProps = Pick<LandingLayoutSectionProps, 'contentWidth' | 'spacing' | 'variant'> & {
  sticky: boolean;
};

const meta: Meta<PreviewProps> = {
  title: 'Layouts/LandingLayout',
  tags: ['autodocs'],
  decorators: [
    (Story, { viewMode }) =>
      viewMode === 'docs' ? (
        <div style={{ maxHeight: 'min(70vh, 40rem)', overflow: 'auto' }}>
          <Story />
        </div>
      ) : (
        <Story />
      ),
  ],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Compose a page with a header, a native main element, full-width sections and a footer. Pass media to the hero for a responsive split layout.',
      },
    },
  },
  args: { sticky: true, contentWidth: 'sm', spacing: 'default', variant: 'muted' },
  argTypes: {
    sticky: { control: 'boolean', description: 'Keep the header in view while scrolling.' },
    contentWidth: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'full'],
      description: 'Width of the event details.',
    },
    spacing: {
      control: 'select',
      options: ['compact', 'default', 'spacious'],
      description: 'Vertical padding of the event details.',
    },
    variant: {
      control: 'radio',
      options: ['default', 'muted'],
      description: 'Background of the event details.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const CenteredHero: Story = {
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        type: 'dynamic',
        transform: (_source: string, { args }: { args: PreviewProps }) => `<LandingLayout>
  <LandingLayoutHeader${args.sticky ? ' sticky' : ''}>
    <ActionGroup justify="between">
      <strong>KZ-Rush</strong>
      <Link href="#event">Event details</Link>
    </ActionGroup>
  </LandingLayoutHeader>
  <main>
    <LandingLayoutHero id="top">
      <h1>Weekend map challenge</h1>
      <p>One map, two days. How fast can you finish?</p>
    </LandingLayoutHero>
    <LandingLayoutSection id="event" contentWidth="${args.contentWidth}" spacing="${args.spacing}" variant="${args.variant}">
      <h2>How to enter</h2>
      <p>Join the challenge server and complete the featured map before Sunday at midnight. Your fastest run counts.</p>
    </LandingLayoutSection>
  </main>
  <LandingLayoutFooter><Link href="#top">Back to top</Link></LandingLayoutFooter>
</LandingLayout>`,
      },
    },
  },
  render: function EventPreview({ sticky, ...section }) {
    // Autodocs renders the primary example twice in the same document.
    const id = useId();
    return (
      <LandingLayout>
        <LandingLayoutHeader sticky={sticky}>
          <ActionGroup justify="between">
            <strong>KZ-Rush</strong>
            <Link href={`#${id}-event`}>Event details</Link>
          </ActionGroup>
        </LandingLayoutHeader>
        <main>
          <LandingLayoutHero id={`${id}-top`}>
            <h1>Weekend map challenge</h1>
            <p>One map, two days. How fast can you finish?</p>
          </LandingLayoutHero>
          <LandingLayoutSection id={`${id}-event`} {...section}>
            <h2>How to enter</h2>
            <p>
              Join the challenge server and complete the featured map before Sunday at midnight.
              Your fastest run counts.
            </p>
          </LandingLayoutSection>
        </main>
        <LandingLayoutFooter>
          <Link href={`#${id}-top`}>Back to top</Link>
        </LandingLayoutFooter>
      </LandingLayout>
    );
  },
};

export const VipMembership: Story = {
  name: 'VIP membership',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: `A split hero, animated statistics, FAQs and a simulated purchase. Prices, perks and counts are sample data. No payment is processed.

<details>
<summary>Show vip-landing.scss</summary>

\`\`\`scss
${vipStyles}
\`\`\`

</details>`,
      },
      source: {
        language: 'tsx',
        code: vipSource.replace("'../../src'", "'@kz-rush/site-ui'"),
      },
    },
  },
  render: () => <VipLanding />,
};

export const PurchaseInteraction: Story = {
  ...VipMembership,
  name: 'Purchase interaction',
  tags: ['!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Simulate purchase' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('VIP activated');
    await expect(canvas.getByRole('link', { name: 'My VIP' })).toHaveAttribute('href', '#pass');
    await userEvent.click(canvas.getByRole('button', { name: 'Reset demo' }));
    await expect(canvas.getByRole('button', { name: 'Simulate purchase' })).toBeVisible();
  },
};
