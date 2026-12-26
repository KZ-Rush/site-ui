import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../button';
import { Result } from '../result';
import {
  CelebrationBurst,
  type CelebrationBurstProps,
  type CelebrationBurstVariant,
} from './celebration-burst';

import './celebration-burst.stories.scss';

const variants: CelebrationBurstVariant[] = ['burst', 'confetti', 'sparkles'];

const meta = {
  title: 'Effects/CelebrationBurst',
  component: CelebrationBurst,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { variant: 'burst' },
  argTypes: {
    variant: { control: 'select', options: variants },
    trigger: { control: false },
    className: { control: false },
    style: { control: false },
  },
} satisfies Meta<typeof CelebrationBurst>;

export default meta;

type Story = StoryObj<typeof meta>;

export const VipPurchase: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Simulate a purchase, then switch variants or replay the animation. In an app, set the trigger after the server confirms the purchase.',
      },
      source: {
        language: 'tsx',
        type: 'dynamic',
        transform: (
          _source: string,
          { args }: { args: CelebrationBurstProps },
        ) => `function VipPurchaseConfirmation({ purchaseId }: { purchaseId?: string }) {
  return (
    <div style={{ position: 'relative', padding: '2rem' }}>
      <div role="status">
        {purchaseId !== undefined && (
          <Result
            status="success"
            title="VIP activated"
            description="Your VIP perks are ready to use."
          />
        )}
      </div>
      <CelebrationBurst variant="${args.variant}" trigger={purchaseId} />
    </div>
  );
}`,
      },
    },
  },
  render: function VipPurchaseDemo({ variant }) {
    const [purchase, setPurchase] = useState<number>();

    return (
      <div className="celebration-story">
        <div className="celebration-story__panel">
          <div role="status">
            {purchase === undefined ? (
              <Result
                title="KZ-Rush VIP"
                description="Your purchase confirmation will appear here."
              />
            ) : (
              <Result
                status="success"
                title="VIP activated"
                description="Your VIP perks are ready to use."
              />
            )}
          </div>
          <CelebrationBurst variant={variant} trigger={purchase} />
        </div>
        <Button onClick={() => setPurchase((current) => (current ?? 0) + 1)}>
          {purchase === undefined ? 'Simulate successful purchase' : 'Replay celebration'}
        </Button>
      </div>
    );
  },
};

export const Variants: Story = {
  parameters: {
    controls: { disable: true },
    docs: {
      source: {
        language: 'tsx',
        code: `function CelebrationVariants() {
  const [replay, setReplay] = useState(0);

  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        {(['burst', 'confetti', 'sparkles'] as const).map((variant) => (
          <div key={variant} style={{ flex: '1 1 16rem' }}>
            <code>{variant}</code>
            <div style={{ position: 'relative', display: 'grid', alignItems: 'center', minHeight: '16rem' }}>
              <Result status="success" title="VIP activated" />
              <CelebrationBurst variant={variant} trigger={replay} />
            </div>
          </div>
        ))}
      </div>
      <Button variant="secondary" onClick={() => setReplay((value) => value + 1)}>
        Replay all
      </Button>
    </>
  );
}`,
      },
    },
  },
  render: function VariantsPreview() {
    const [replay, setReplay] = useState(0);

    return (
      <div className="celebration-story">
        <div className="celebration-story__comparison">
          {variants.map((variant) => (
            <div key={variant}>
              <code className="celebration-story__label">{variant}</code>
              <div className="celebration-story__panel">
                <Result status="success" title="VIP activated" />
                <CelebrationBurst variant={variant} trigger={replay} />
              </div>
            </div>
          ))}
        </div>
        <Button variant="secondary" onClick={() => setReplay((value) => value + 1)}>
          Replay all
        </Button>
      </div>
    );
  },
};
