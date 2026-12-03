import { Bell, ChartLine, Gear, Key, Pulse, TreeStructure } from '@phosphor-icons/react';

import {
  AppShell,
  Box,
  Heading,
  Sidebar,
  SidebarItem,
  SidebarSection,
  Text,
} from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box border="subtle" radius="lg">
      <AppShell
        brand={<Text weight="semibold">Echopoint</Text>}
        sidebar={
          <Sidebar
            header={<Text weight="semibold">Payments</Text>}
            footer={
              <Text size="sm" tone="muted">
                alex@acme.dev
              </Text>
            }
          >
            <SidebarSection label="Build">
              <SidebarItem href="#flows" icon={<TreeStructure />} active>
                Flows
              </SidebarItem>
              <SidebarItem href="#monitors" icon={<Pulse />} count={2}>
                Monitors
              </SidebarItem>
              <SidebarItem href="#insights" icon={<ChartLine />}>
                Insights
              </SidebarItem>
            </SidebarSection>
            <SidebarSection label="Workspace">
              <SidebarItem href="#alerts" icon={<Bell />}>
                Alerts
              </SidebarItem>
              <SidebarItem href="#keys" icon={<Key />}>
                API keys
              </SidebarItem>
              <SidebarItem href="#settings" icon={<Gear />}>
                Settings
              </SidebarItem>
            </SidebarSection>
          </Sidebar>
        }
      >
        <Box padding={8}>
          <Heading level={1} size={2}>
            Flows
          </Heading>
        </Box>
      </AppShell>
    </Box>
  );
}
