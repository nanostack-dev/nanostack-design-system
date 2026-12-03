import { Button, CommandPalette, Kbd } from '@nanostackorg/design-system';
import { ChartLine, Flask, FlowArrow, Gear, Key, Plus, UsersThree } from '@phosphor-icons/react';

const go = (page: string) => () => console.info(`Go to ${page}`);

export default function Example() {
  return (
    <CommandPalette
      shortcut={false}
      trigger={
        <Button variant="outline" trailing={<Kbd keys={['⌘', 'K']} label="Command K" />}>
          Search
        </Button>
      }
      groups={[
        {
          label: 'Actions',
          items: [
            {
              id: 'new-flow',
              label: 'Create flow',
              icon: <Plus />,
              shortcut: ['C'],
              onSelect: go('new flow'),
            },
            {
              id: 'new-key',
              label: 'Create API key',
              icon: <Key />,
              keywords: ['token', 'secret'],
              onSelect: go('new API key'),
            },
          ],
        },
        {
          label: 'Go to',
          items: [
            {
              id: 'flows',
              label: 'Flows',
              icon: <FlowArrow />,
              shortcut: ['G', 'F'],
              onSelect: go('flows'),
            },
            {
              id: 'monitors',
              label: 'Monitors',
              icon: <ChartLine />,
              shortcut: ['G', 'M'],
              onSelect: go('monitors'),
            },
            {
              id: 'tests',
              label: 'Test runs',
              icon: <Flask />,
              keywords: ['executions', 'history'],
              onSelect: go('test runs'),
            },
            {
              id: 'members',
              label: 'Members',
              icon: <UsersThree />,
              hint: 'Settings',
              onSelect: go('members'),
            },
            {
              id: 'settings',
              label: 'Workspace settings',
              icon: <Gear />,
              hint: 'Settings',
              onSelect: go('settings'),
            },
          ],
        },
      ]}
    />
  );
}
