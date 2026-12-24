import preview from '../../../.storybook/preview';

import { Badge } from './badge';

const meta = preview.meta({
  component: Badge,
  tags: ['ai-generated'],
});

export default meta;

export const Default = meta.story({
  args: { children: 'New' },
});

export const Secondary = meta.story({
  args: { variant: 'secondary', children: 'Secondary' },
});

export const Destructive = meta.story({
  args: { variant: 'destructive', children: 'Destructive' },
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