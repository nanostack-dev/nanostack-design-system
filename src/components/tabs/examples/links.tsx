import { ChartLine, ClockCounterClockwise, Gear, Pulse } from '@phosphor-icons/react';

import { Tab, TabList, Tabs } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Tabs value="runs">
      <TabList label="Flow sections">
        <Tab value="overview" href="#overview" icon={<ChartLine />}>
          Overview
        </Tab>
        <Tab value="runs" href="#runs" icon={<ClockCounterClockwise />}>
          Runs
        </Tab>
        <Tab value="monitors" href="#monitors" icon={<Pulse />} count={2}>
          Monitors
        </Tab>
        <Tab value="settings" href="#settings" icon={<Gear />}>
          Settings
        </Tab>
      </TabList>
    </Tabs>
  );
}
