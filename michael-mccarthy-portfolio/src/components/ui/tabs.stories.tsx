import preview from '../../../.storybook/preview';

import { expect } from 'storybook/test';

import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';

const meta = preview.meta({
  component: Tabs,
  tags: ['ai-generated'],
});

export default meta;

export const Default = meta.story({
  render: () => (
    <Tabs defaultValue="account" className="w-80">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Manage your filing preferences.</TabsContent>
      <TabsContent value="password">Update your password.</TabsContent>
    </Tabs>
  ),
});

export const Line = meta.story({
  render: () => (
    <Tabs defaultValue="account" className="w-80">
      <TabsList variant="line">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Manage your filing preferences.</TabsContent>
      <TabsContent value="password">Update your password.</TabsContent>
    </Tabs>
  ),
});

export const Vertical = meta.story({
  render: () => (
    <Tabs defaultValue="one" orientation="vertical" className="w-80">
      <div className="flex gap-4">
        <TabsList>
          <TabsTrigger value="one">One</TabsTrigger>
          <TabsTrigger value="two">Two</TabsTrigger>
        </TabsList>
        <div className="flex-1">
          <TabsContent value="one">First panel</TabsContent>
          <TabsContent value="two">Second panel</TabsContent>
        </div>
      </div>
    </Tabs>
  ),
});

export const SwitchesPanel = meta.story({
  render: () => (
    <Tabs defaultValue="account" className="w-80">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Manage your filing preferences.</TabsContent>
      <TabsContent value="password">Update your password.</TabsContent>
    </Tabs>
  ),
  play: async ({ canvas }) => {
    await canvas.getByRole('tab', { name: 'Password' }).click();
    await expect(canvas.getByText('Update your password.')).toBeVisible();
  },
});