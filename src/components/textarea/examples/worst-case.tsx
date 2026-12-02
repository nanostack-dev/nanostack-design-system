import { Box, Field, Stack, Textarea } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <Stack gap={5}>
        <Field label="Response body, one unbroken line" description="Pasted from a failing run.">
          <Textarea
            mono
            maxRows={4}
            defaultValue="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ3c19wYXltZW50cyIsIndvcmtzcGFjZSI6InBheW1lbnRzLXByb2R1Y3Rpb24iLCJpYXQiOjE3MzMxMjM0NTZ9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c"
          />
        </Field>
        <Field label="Notes" optional>
          <Textarea placeholder="" />
        </Field>
      </Stack>
    </Box>
  );
}
