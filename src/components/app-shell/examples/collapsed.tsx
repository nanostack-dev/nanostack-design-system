import { Gear, Key, Pulse, TreeStructure } from '@phosphor-icons/react';

import {
  AppShell,
  Box,
  Sidebar,
  SidebarItem,
  SidebarSection,
  Text,
} from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Box border="subtle" radius="lg">
      <AppShell
        defaultCollapsed
        sidebar={
          <Sidebar>
            <SidebarSection label="Build">
              <SidebarItem href="#flows" icon={<TreeStructure />} active>
                Flows
              </SidebarItem>
              <SidebarItem href="#monitors" icon={<Pulse />} count={2}>
                Monitors
              </SidebarItem>
            </SidebarSection>
            <SidebarSection label="Workspace">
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
          <Text tone="muted">The flow editor folds the sidebar to give the canvas room.</Text>
        </Box>
      </AppShell>
    </Box>
  );
}
