import preview from '../../../.storybook/preview';

import { Separator } from './separator';

const meta = preview.meta({
  component: Separator,
  tags: ['ai-generated'],
});

export default meta;

export const Horizontal = meta.story({
  args: { orientation: 'horizontal', className: 'my-4' },
});

export const Vertical = meta.story({
  render: () => (
    <div className="flex items-center gap-3">
      <span>Left</span>
      <Separator orientation="vertical" className="h-8" />
      <span>Right</span>
    </div>
  ),
});