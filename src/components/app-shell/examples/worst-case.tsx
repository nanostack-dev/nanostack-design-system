import { Pulse, TreeStructure } from '@phosphor-icons/react';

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
        sidebar={
          <Sidebar
            header={
              <Text weight="semibold" truncate>
                Payments reconciliation for the European Union
              </Text>
            }
          >
            <SidebarSection label="Operations and reliability engineering">
              <SidebarItem href="#flows" icon={<TreeStructure />} active>
                Integration test flows for every connected account
              </SidebarItem>
              <SidebarItem href="#monitors" icon={<Pulse />} count={1284}>
                Monitors
              </SidebarItem>
            </SidebarSection>
          </Sidebar>
        }
      >
        <Box padding={8}>
          <Text tone="muted">Page</Text>
        </Box>
      </AppShell>
    </Box>
  );
}
