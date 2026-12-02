import { Tab, TabList, TabPanel, Tabs, Text } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Tabs defaultValue="overview">
      <TabList label="Flow sections">
        <Tab value="overview">Overview</Tab>
        <Tab value="runs" count={1284}>
          Runs
        </Tab>
        <Tab value="monitors">Monitors</Tab>
        <Tab value="settings">Settings</Tab>
      </TabList>
      <TabPanel value="overview">
        <Text tone="muted">Success rate, duration and the last ten runs.</Text>
      </TabPanel>
      <TabPanel value="runs">
        <Text tone="muted">Every run with its status, duration and trigger.</Text>
      </TabPanel>
      <TabPanel value="monitors">
        <Text tone="muted">Schedules that run this flow.</Text>
      </TabPanel>
      <TabPanel value="settings">
        <Text tone="muted">Name, environment and notifications.</Text>
      </TabPanel>
    </Tabs>
  );
}
