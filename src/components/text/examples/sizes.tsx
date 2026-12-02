import { Stack, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Stack gap={2}>
      <Text size="lg" weight="semibold">
        16 px semibold for emphasis in dialogs
      </Text>
      <Text>14 px regular for body text</Text>
      <Text size="sm" tone="muted">
        13 px for secondary lines and table cells
      </Text>
      <Text size="xs" tone="subtle">
        12 px for timestamps and footnotes
      </Text>
      <Text mono>run_8f3a1c</Text>
      <Text tabular>1,284 runs · 30.02 s</Text>
    </Stack>
  );
}
