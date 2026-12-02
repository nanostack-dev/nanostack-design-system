import { Button, Field, Input, Stack } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <Stack gap={4} align="start">
        <Field
          label="Alert email"
          validationMode="onBlur"
          validate={(value) =>
            typeof value === 'string' && value.endsWith('@example.com')
              ? 'Use a mailbox your team reads.'
              : null
          }
        >
          <Input type="email" required defaultValue="ops@example.com" />
        </Field>
        <Button type="submit" variant="solid" tone="accent">
          Save
        </Button>
      </Stack>
    </form>
  );
}
