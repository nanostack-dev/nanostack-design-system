import { Box, Tab, TabList, Tabs } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box maxWidth="sm">
      <Tabs defaultValue="overview">
        <TabList label="Workspace sections">
          <Tab value="overview">Overview</Tab>
          <Tab value="flows" count={124}>
            Flows
          </Tab>
          <Tab value="monitors" count={1048}>
            Monitors
          </Tab>
          <Tab value="environments">Environments and variables</Tab>
          <Tab value="members">Members</Tab>
          <Tab value="settings" disabled>
            Settings
          </Tab>
        </TabList>
      </Tabs>
    </Box>
  );
}
