import { Field, Grid, Input } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Grid columns={2} gap={4}>
      <Field label="Run every">
        <Input defaultValue="5 minutes" />
      </Field>
      <Field label="Time limit per run">
        <Input defaultValue="30 seconds" />
      </Field>
    </Grid>
  );
}
