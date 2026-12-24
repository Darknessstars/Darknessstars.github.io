import preview from '../../../.storybook/preview';

import { expect } from 'storybook/test';

import { Input } from './input';
import { Label } from './label';

const meta = preview.meta({
  component: Input,
  tags: ['ai-generated'],
});

export default meta;

export const Default = meta.story({
  args: { type: 'email', placeholder: 'Email address' },
});

export const Types = meta.story({
  render: () => (
    <div className="grid w-80 gap-3">
      <Input type="email" placeholder="Email" />
      <Input type="password" placeholder="Password" />
      <Input type="number" placeholder="Number" />
      <Input type="tel" placeholder="Telephone" />
    </div>
  ),
});

export const Disabled = meta.story({
  args: { placeholder: 'Disabled', disabled: true },
});

export const Invalid = meta.story({
  args: { 'aria-invalid': true, placeholder: 'Enter email' },
});

export const Typing = meta.story({
  render: () => (
    <div className="grid w-80 gap-2">
      <Label htmlFor="typed-email">Email</Label>
      <Input id="typed-email" type="email" placeholder="you@example.com" />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByLabelText('Email');
    await userEvent.type(input, 'a@b.com');
    await expect(input).toHaveValue('a@b.com');
  },
});