import preview from '../../../.storybook/preview';

import { expect, within } from 'storybook/test';

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from './select';

const meta = preview.meta({
  component: Select,
  tags: ['ai-generated'],
});

export default meta;

export const Default = meta.story({
  render: () => (
    <Select items={{ apple: 'Apple', banana: 'Banana', cherry: 'Cherry' }}>
      <SelectTrigger aria-label="Fruit" className="w-48">
        <SelectValue placeholder="Pick a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="cherry">Cherry</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
});

export const Grouped = meta.story({
  render: () => (
    <Select
      items={{
        individual: 'Individual',
        business: 'Business',
        email: 'Email support',
        phone: 'Phone support',
      }}
    >
      <SelectTrigger aria-label="Support plan" className="w-48">
        <SelectValue placeholder="Choose a plan" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Filing</SelectLabel>
          <SelectItem value="individual">Individual</SelectItem>
          <SelectItem value="business">Business</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Support</SelectLabel>
          <SelectItem value="email">Email support</SelectItem>
          <SelectItem value="phone">Phone support</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
});

export const Small = meta.story({
  render: () => (
    <Select
      defaultValue="banana"
      items={{ apple: 'Apple', banana: 'Banana', cherry: 'Cherry' }}
    >
      <SelectTrigger aria-label="Fruit" size="sm" className="w-44">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="cherry">Cherry</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
});

export const Disabled = meta.story({
  render: () => (
    <Select
      disabled
      items={{ apple: 'Apple', banana: 'Banana', cherry: 'Cherry' }}
    >
      <SelectTrigger aria-label="Fruit" className="w-48">
        <SelectValue placeholder="Pick a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
});

export const SelectsItem = meta.story({
  render: () => (
    <Select items={{ apple: 'Apple', banana: 'Banana', cherry: 'Cherry' }}>
      <SelectTrigger aria-label="Fruit" className="w-48">
        <SelectValue placeholder="Pick a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="cherry">Cherry</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
  play: async ({ canvasElement, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox'));
    const option = await within(canvasElement.ownerDocument.body).findByRole(
      'option',
      { name: 'Cherry' },
    );
    await userEvent.click(option);
    await expect(canvas.getByRole('combobox')).toHaveTextContent('Cherry');
  },
});