import { CaretDown } from '@phosphor-icons/react';

import { Box, Button, FilterBar } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="md">
      <FilterBar
        label="Filter runs"
        search={{
          value: 'payment_intent.succeeded webhook for every connected account',
          onChange: () => {},
          placeholder: 'Search runs',
        }}
        activeCount={4}
        onClear={() => {}}
      >
        <Button size="sm" trailing={<CaretDown />}>
          Status: Failed, Timed out
        </Button>
        <Button size="sm" trailing={<CaretDown />}>
          Environment: production-eu-central
        </Button>
        <Button size="sm" trailing={<CaretDown />}>
          Trigger: Monitor
        </Button>
        <Button size="sm" trailing={<CaretDown />}>
          Started: Last 30 days
        </Button>
      </FilterBar>
    </Box>
  );
}
