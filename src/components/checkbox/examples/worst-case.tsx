import { Box, Checkbox, CheckboxGroup, FieldGroup } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <FieldGroup legend="Retry policy for payments-production-eu-central-1-blue-green-candidate">
        <CheckboxGroup>
          <Checkbox
            value="a"
            label="Retry every step that fails with a 5xx response from api.acme-payments-production.example.com"
            description="pi_3NsK9LKj2eZvKYlo1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z"
          />
          <Checkbox
            value="b"
            label="run_01HZX8F3A1C9D4E5F6G7H8J9K0M1N2P3Q4R5S6T7V8W9X0Y1Z2A3B4C5D6E7F8G9H0"
          />
          <Checkbox value="c" label="Select run_8f3a1c" labelHidden />
        </CheckboxGroup>
      </FieldGroup>
    </Box>
  );
}
