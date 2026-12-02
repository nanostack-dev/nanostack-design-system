import {
  Badge,
  Breadcrumb,
  Button,
  PageHeader,
  Tab,
  TabList,
  Tabs,
  Text,
} from '@nanostackorg/design-system';

export default function Example() {
  return (
    <PageHeader
      breadcrumb={
        <Breadcrumb items={[{ label: 'Flows', href: '/flows' }, { label: 'Checkout' }]} />
      }
      title="Checkout"
      description="Creates a payment intent, confirms it and waits for the payment_intent.succeeded webhook."
      meta={
        <>
          <Badge tone="success" dot>
            Passing
          </Badge>
          <Text as="span" size="sm" tone="muted">
            Owned by Maya Okafor
          </Text>
          <Text as="span" size="sm" tone="muted">
            Updated 2 hours ago
          </Text>
        </>
      }
      actions={
        <>
          <Button>Duplicate</Button>
          <Button variant="solid" tone="accent">
            Run flow
          </Button>
        </>
      }
      tabs={
        <Tabs value="overview">
          <TabList label="Flow sections">
            <Tab value="overview" href="/flows/checkout">
              Overview
            </Tab>
            <Tab value="runs" href="/flows/checkout/runs" count={128}>
              Runs
            </Tab>
            <Tab value="monitors" href="/flows/checkout/monitors">
              Monitors
            </Tab>
            <Tab value="settings" href="/flows/checkout/settings">
              Settings
            </Tab>
          </TabList>
        </Tabs>
      }
    />
  );
}
