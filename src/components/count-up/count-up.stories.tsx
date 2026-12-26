import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../button';
import { Statistic } from '../statistic';
import { CountUp, type CountUpProps } from './count-up';

const meta = {
  title: 'Effects/CountUp',
  component: CountUp,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { value: 12854, from: 0, duration: 1200, locale: 'en-US' },
  argTypes: {
    duration: { control: { type: 'number', min: 0, step: 100 } },
    formatOptions: { control: false },
  },
} satisfies Meta<typeof CountUp>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CompletedRuns: Story = {
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        type: 'dynamic',
        transform: (_source: string, { args }: { args: CountUpProps }) =>
          `<Statistic
  title="Completed runs"
  value={${args.value}}
  formatter={(value) => (
    <CountUp value={Number(value)} from={${args.from}} duration={${args.duration}} locale="${args.locale}" />
  )}
/>`,
      },
    },
  },
  render: function RunsPreview(args) {
    const [replay, setReplay] = useState(0);
    return (
      <div style={{ display: 'grid', gap: '1rem', fontFamily: 'var(--rush-font-sans)' }}>
        <Statistic
          title="Completed runs"
          value={args.value}
          formatter={() => <CountUp key={replay} {...args} />}
        />
        <Button variant="secondary" onClick={() => setReplay((previous) => previous + 1)}>
          Replay count
        </Button>
      </div>
    );
  },
};
