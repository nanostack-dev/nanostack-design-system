import { Button, EmptyState, Box } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="xs">
      <EmptyState
        title="No runs match the filters you applied to the payments-production-eu-west-1 workspace"
        description="wh_delivery_01HZX9K2M7Q4T8V6B3N5C1D0EFGHIJKLMNOPQRSTUVWXYZ0123456789 and 12,847,302,118 other deliveries are hidden by the status, environment and date range filters you set."
        actions={
          <>
            <Button variant="solid" tone="accent">
              Clear all 7 filters and reload the full history
            </Button>
            <Button>Cancel</Button>
          </>
        }
      />
    </Box>
  );
}
