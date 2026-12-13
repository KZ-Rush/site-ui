import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';

import { Button } from './button';
import { Avatar } from '../avatar';

const meta = {
  title: 'Components/Button',
  component: Button,

  tags: ['autodocs'],

  parameters: {
    layout: 'centered',
  },

  args: {
    children: 'Button',
    variant: 'default',
    size: 'default',
    disabled: false,
    onClick: fn(),
  },

  argTypes: {
    children: {
      control: 'text',
    },

    variant: {
      control: 'select',

      options: ['default', 'destructive', 'outline', 'secondary', 'ghost', 'link'],
    },

    size: {
      control: 'select',

      options: ['default', 'sm', 'lg', 'icon'],
    },

    disabled: {
      control: 'boolean',
    },

    href: {
      control: 'text',
    },

    onClick: {
      control: false,
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Delete',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
  },
};

export const SecondaryDisabled: Story = {
  args: {
    variant: 'secondary',
    disabled: true,
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
  },
};

export const LinkVariant: Story = {
  args: {
    variant: 'link',
    children: 'View details',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
  },
};

export const Icon: Story = {
  args: {
    size: 'icon',
    'aria-label': 'Add record',
    children: (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const AsLink: Story = {
  args: {
    href: 'https://kz-rush.ru',
    children: 'Open KZ-Rush',
  },
};

export const Unstyled: Story = {
  args: {
    variant: 'unstyled',
    children: 'Unstyled button',
  },
};

export const DisabledLink: Story = {
  args: {
    href: 'https://kz-rush.ru',
    disabled: true,
    children: 'Unavailable',
  },
};

export const DisabledLinkVariant: Story = {
  args: {
    variant: 'link',
    disabled: true,
    children: 'Unavailable',
  },
};

export const AllVariants: Story = {
  parameters: {
    controls: {
      disable: true,
    },
    docs: {
      source: {
        code: `<div style={{ display: 'grid', gap: '1rem' }}>
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
    <Button>Primary</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="outline">Outline</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="link">Link</Button>
    <Button variant="destructive">Destructive</Button>
  </div>
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
    <Button disabled>Primary</Button>
    <Button variant="secondary" disabled>Secondary</Button>
    <Button variant="outline" disabled>Outline</Button>
    <Button variant="ghost" disabled>Ghost</Button>
    <Button variant="link" disabled>Link</Button>
    <Button variant="destructive" disabled>Destructive</Button>
  </div>
</div>`,
      },
    },
  },
  render: () => (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
        <Button variant="destructive">Destructive</Button>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
        <Button disabled>Primary</Button>
        <Button disabled variant="secondary">
          Secondary
        </Button>
        <Button disabled variant="outline">
          Outline
        </Button>
        <Button disabled variant="ghost">
          Ghost
        </Button>
        <Button disabled variant="link">
          Link
        </Button>
        <Button disabled variant="destructive">
          Destructive
        </Button>
      </div>
    </div>
  ),
};

export const ClickInteraction: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Button' });

    await userEvent.click(button);

    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const AvatarButton: Story = {
  args: {
    variant: 'unstyled',
    'aria-label': 'Open user menu',
  },

  render: (args) => (
    <Button {...args}>
      <Avatar alt="User avatar" fallback="AR" />
    </Button>
  ),
};
