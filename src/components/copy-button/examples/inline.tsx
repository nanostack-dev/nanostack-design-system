import { CopyButton, Inline, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Inline gap={2} align="center">
      <Text as="span" mono>
        ep_live_8Kq2…x4Zt
      </Text>
      <CopyButton
        value="ep_live_8Kq2Lm9RvY3wTn5Pj7Hs1Dc6Fb0Gx4Zt"
        label="Copy API key"
        variant="outline"
        size="sm"
      />
    </Inline>
  );
}
