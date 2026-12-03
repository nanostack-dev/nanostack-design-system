import { useState } from 'react';

import { Button, Sheet, Stack, Text } from '@nanostackorg/design-system';

const deliveries = [
  { id: 'd_81', status: '502 Bad Gateway', endpoint: 'https://hooks.acme.dev/checkout' },
  { id: 'd_82', status: '200 OK', endpoint: 'https://hooks.acme.dev/checkout' },
  { id: 'd_83', status: '504 Timeout', endpoint: 'https://hooks.acme.dev/billing' },
];

export default function Example() {
  const [selected, setSelected] = useState<string | null>('d_81');
  const delivery = deliveries.find((item) => item.id === selected);
  return (
    <>
      <Stack gap={2} align="start">
        {deliveries.map((item) => (
          <Button
            key={item.id}
            variant={item.id === selected ? 'soft' : 'ghost'}
            onClick={() => setSelected(item.id)}
          >
            Delivery {item.id}
          </Button>
        ))}
      </Stack>
      <Sheet
        modal={false}
        size="sm"
        open={delivery !== undefined}
        onOpenChange={(next) => {
          if (!next) setSelected(null);
        }}
        title={`Delivery ${delivery?.id ?? ''}`}
        description={delivery?.status}
      >
        <Text mono>{delivery?.endpoint}</Text>
      </Sheet>
    </>
  );
}
