import { Badge, Box, Breadcrumb, Button, PageHeader, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="sm">
      <PageHeader
        breadcrumb={
          <Breadcrumb
            items={[
              { label: 'Flows', href: '/flows' },
              {
                label:
                  'payments-reconciliation-nightly-eu-central-1-with-retries-and-dead-letter-handling',
              },
            ]}
          />
        }
        title="payments-reconciliation-nightly-eu-central-1-with-retries-and-dead-letter-handling"
        description="Reconciles 12,345,678 settled payments against the ledger every night, retries failed lookups for up to 72 hours and posts the unmatched ones to the finance channel."
        meta={
          <>
            <Badge tone="warning" dot>
              Degraded
            </Badge>
            <Text as="span" size="sm" tone="muted">
              Owned by Alexandria Montgomery-Featherstonehaugh
            </Text>
          </>
        }
        actions={
          <>
            <Button>Duplicate</Button>
            <Button>Export</Button>
            <Button>Pause monitors</Button>
            <Button variant="solid" tone="accent">
              Run flow
            </Button>
          </>
        }
      />
    </Box>
  );
}
