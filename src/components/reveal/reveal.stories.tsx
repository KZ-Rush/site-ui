import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../button';
import { Card, CardDescription, CardHeader, CardTitle } from '../card';
import { Reveal, type RevealProps, type RevealVariant } from './reveal';

import './reveal.stories.scss';

const variants: RevealVariant[] = ['fade', 'fade-up', 'scale'];

const meta = {
  title: 'Effects/Reveal',
  component: Reveal,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  args: { variant: 'fade-up', delay: 0 },
  argTypes: {
    variant: { control: 'select', options: variants },
    delay: { control: { type: 'number', min: 0, step: 50 } },
    children: { control: false },
  },
} satisfies Meta<typeof Reveal>;

export default meta;
type Story = StoryObj<typeof meta>;

const features = [
  { title: 'Discover maps', description: 'Filter by difficulty and find your next challenge.' },
  { title: 'Record a run', description: 'Save your best time and follow your progress.' },
  { title: 'Compare times', description: 'See where you stand on the leaderboard.' },
];

function featureSource({ variant = 'fade-up', delay = 0 }: RevealProps) {
  return features
    .map(
      (
        { title, description },
        index,
      ) => `  <Reveal variant="${variant}" delay={${delay + index * 140}}>
    <Card>
      <CardHeader>
        <CardTitle>${title}</CardTitle>
        <CardDescription>${description}</CardDescription>
      </CardHeader>
    </Card>
  </Reveal>`,
    )
    .join('\n');
}

function Features({ variant, delay = 0 }: RevealProps) {
  return features.map(({ title, description }, index) => (
    <Reveal key={title} variant={variant} delay={delay + index * 140}>
      <Card>
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
      </Card>
    </Reveal>
  ));
}

export const Staggered: Story = {
  parameters: {
    docs: {
      source: {
        language: 'tsx',
        type: 'dynamic',
        transform: (_source: string, { args }: { args: RevealProps }) =>
          `<section aria-label="Features">\n${featureSource(args)}\n</section>`,
      },
    },
  },
  render: function StaggeredPreview(args) {
    const [replay, setReplay] = useState(0);
    return (
      <div className="reveal-story">
        <div className="reveal-story__cards">
          <Features key={`${replay}-${args.variant}-${args.delay}`} {...args} />
        </div>
        <Button variant="secondary" onClick={() => setReplay((previous) => previous + 1)}>
          Replay reveal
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
        code: `<div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
  {(['fade', 'fade-up', 'scale'] as const).map((variant) => (
    <div key={variant}>
      <code>{variant}</code>
      <Reveal variant={variant}>
        <Card>
          <CardHeader>
            <CardTitle>Discover maps</CardTitle>
            <CardDescription>Find your next challenge.</CardDescription>
          </CardHeader>
        </Card>
      </Reveal>
    </div>
  ))}
</div>`,
      },
    },
  },
  render: function VariantsPreview() {
    const [replay, setReplay] = useState(0);

    return (
      <div className="reveal-story">
        <div className="reveal-story__cards reveal-story__comparison">
          {variants.map((variant) => (
            <div key={variant}>
              <code className="reveal-story__label">{variant}</code>
              <Reveal key={replay} variant={variant}>
                <Card>
                  <CardHeader>
                    <CardTitle>Discover maps</CardTitle>
                    <CardDescription>Find your next challenge.</CardDescription>
                  </CardHeader>
                </Card>
              </Reveal>
            </div>
          ))}
        </div>
        <Button variant="secondary" onClick={() => setReplay((previous) => previous + 1)}>
          Replay all
        </Button>
      </div>
    );
  },
};

export const ScrollReveal: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Scroll through the steps. Each card enters once. Restart to try again.',
      },
      source: {
        language: 'tsx',
        type: 'dynamic',
        transform: (_source: string, { args }: { args: RevealProps }) =>
          `<div style={{ maxHeight: '10rem', overflowY: 'auto' }}>\n${featureSource(args)}\n</div>`,
      },
    },
  },
  render: function ScrollPreview(args) {
    const [replay, setReplay] = useState(0);
    return (
      <div className="reveal-story">
        <div
          key={`${replay}-${args.variant}-${args.delay}`}
          className="reveal-story__scroll"
          role="region"
          aria-label="Scroll reveal preview"
          tabIndex={0}
        >
          <Features {...args} />
        </div>
        <Button variant="secondary" onClick={() => setReplay((previous) => previous + 1)}>
          Restart scroll preview
        </Button>
      </div>
    );
  },
};
