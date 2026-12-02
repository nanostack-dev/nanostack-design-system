import { Field, Stack, Textarea } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={5}>
      <Field label="Notes, two lines">
        <Textarea rows={2} placeholder="Why this monitor exists" />
      </Field>
      <Field label="Headers, grows up to six lines" description="One header per line.">
        <Textarea
          mono
          rows={3}
          maxRows={6}
          defaultValue={
            'Accept: application/json\nX-Request-Id: run_01HZX\nAuthorization: Bearer ek_test_51Ns\nX-Region: eu-west-1\nCache-Control: no-cache\nX-Retry: 3\nX-Trace: 4bf92f35'
          }
        />
      </Field>
    </Stack>
  );
}
