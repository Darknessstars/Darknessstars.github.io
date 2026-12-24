import preview from '../../../.storybook/preview';

import { Input } from './input';
import { Label } from './label';

const meta = preview.meta({
  component: Label,
  tags: ['ai-generated'],
});

export default meta;

export const Default = meta.story({
  args: { children: 'Email address' },
});

export const WithInput = meta.story({
  render: () => (
    <div className="grid w-80 gap-2">
      <Label htmlFor="label-input">Email address</Label>
      <Input id="label-input" type="email" placeholder="you@example.com" />
    </div>
  ),
});

export const Disabled = meta.story({
  render: () => (
    <div className="group w-80 gap-2" data-disabled="true">
      <Label htmlFor="disabled-label-input">Disabled email</Label>
      <Input
        id="disabled-label-input"
        type="email"
        disabled
        defaultValue="a@b.com"
      />
    </div>
  ),
});