import preview from '../../../.storybook/preview';

import { PlusIcon } from 'lucide-react';
import { expect, fn } from 'storybook/test';

import { Button } from './button';

const onClick = fn();

const meta = preview.meta({
  component: Button,
  tags: ['ai-generated'],
});

export default meta;

export const Default = meta.story({
  args: { children: 'Button', onClick },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /button/i }));
    await expect(onClick).toHaveBeenCalled();
  },
});

export const Secondary = meta.story({
  args: { variant: 'secondary', children: 'Secondary' },
});

export const Destructive = meta.story({
  args: { variant: 'destructive', children: 'Delete' },
});

export const Outline = meta.story({
  args: { variant: 'outline', children: 'Outline' },
});

export const Ghost = meta.story({
  args: { variant: 'ghost', children: 'Ghost' },
});

export const Link = meta.story({
  args: { variant: 'link', children: 'Link' },
});

export const Sizes = meta.story({
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Add">
        <PlusIcon className="size-4" />
      </Button>
    </div>
  ),
});

export const Icon = meta.story({
  args: {
    'aria-label': 'Add item',
    children: <PlusIcon className="size-4" />,
  },
});

export const Disabled = meta.story({
  args: { children: 'Disabled', disabled: true },
});

export const CssCheck = meta.story({
  args: { children: 'Submit' },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: /submit/i });
    await expect(getComputedStyle(button).backgroundColor).toBe(
      'rgb(25, 29, 33)',
    );
  },
});