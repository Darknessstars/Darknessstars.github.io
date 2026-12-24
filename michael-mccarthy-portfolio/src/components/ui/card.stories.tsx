import preview from '../../../.storybook/preview';

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card';

const meta = preview.meta({
  component: Card,
  tags: ['ai-generated'],
});

export default meta;

export const Default = meta.story({
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Project overview</CardTitle>
        <CardDescription>
          A clear snapshot of the case study.
        </CardDescription>
        <CardAction>
          <button type="button" className="text-sm text-primary underline">
            Explore
          </button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Research, interaction design, and delivery for a customer portal.
        </p>
      </CardContent>
      <CardFooter>
        <button type="button" className="text-sm font-medium">
          View case study
        </button>
      </CardFooter>
    </Card>
  ),
});

export const Small = meta.story({
  render: () => (
    <Card size="sm" className="w-80">
      <CardHeader>
        <CardTitle>Project focus</CardTitle>
        <CardDescription>Mobile commerce</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          A shopping experience designed around checkout and store inventory.
        </p>
      </CardContent>
    </Card>
  ),
});