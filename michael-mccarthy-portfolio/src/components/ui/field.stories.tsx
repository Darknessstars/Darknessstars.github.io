import preview from '../../../.storybook/preview';

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from './field';
import { Input } from './input';

const meta = preview.meta({
  component: Field,
  tags: ['ai-generated'],
});

export default meta;

export const Vertical = meta.story({
  render: () => (
    <FieldSet>
      <FieldLegend>Contact details</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <FieldContent>
            <Input id="email" type="email" placeholder="you@example.com" />
            <FieldDescription>
              Best email for a project follow-up.
            </FieldDescription>
          </FieldContent>
        </Field>
      </FieldGroup>
    </FieldSet>
  ),
});

export const Horizontal = meta.story({
  render: () => (
    <Field orientation="horizontal">
      <FieldLabel htmlFor="phone">Phone</FieldLabel>
      <FieldContent>
        <Input id="phone" type="tel" placeholder="(555) 000-0000" />
        <FieldDescription>Used for urgent notices.</FieldDescription>
      </FieldContent>
    </Field>
  ),
});

export const Responsive = meta.story({
  render: () => (
    <FieldGroup>
      <Field orientation="responsive">
        <FieldLabel htmlFor="company">Company</FieldLabel>
        <FieldContent>
          <Input id="company" placeholder="Acme Consulting" />
          <FieldDescription>
            Add context about the project you have in mind.
          </FieldDescription>
        </FieldContent>
      </Field>
    </FieldGroup>
  ),
});

export const ErrorState = meta.story({
  name: 'Error',
  render: () => (
    <Field>
      <FieldLabel htmlFor="bad-email">Email</FieldLabel>
      <FieldContent>
        <Input
          id="bad-email"
          type="email"
          aria-invalid="true"
          defaultValue="not-an-email"
        />
        <FieldDescription>Use a valid email address.</FieldDescription>
        <FieldError errors={[{ message: 'Enter a valid email address.' }]} />
      </FieldContent>
    </Field>
  ),
});

export const Separator = meta.story({
  render: () => (
    <Field>
      <FieldLabel htmlFor="phone-alt">Phone</FieldLabel>
      <FieldContent>
        <FieldSeparator>or</FieldSeparator>
        <Input id="phone-alt" type="tel" placeholder="(555) 000-0000" />
        <FieldDescription>Use a phone number instead.</FieldDescription>
      </FieldContent>
    </Field>
  ),
});