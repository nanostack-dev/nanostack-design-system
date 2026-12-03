// The home page's live screen: an Echopoint monitors page built only from public components,
// the way a product would build it.
import {
  Badge,
  Button,
  ButtonLink,
  DataTable,
  DesignSystemProvider,
  FilterBar,
  Grid,
  PageHeader,
  Stack,
  Stat,
  Text,
  type DataTableColumn,
} from '@nanostackorg/design-system';
import { CaretDown, Plus } from '@phosphor-icons/react';
import { useState } from 'react';

import { useSiteSettings } from './ExamplePreview';

interface Monitor {
  id: string;
  name: string;
  status: 'Passing' | 'Failing' | 'Paused';
  schedule: string;
  p95: number;
  lastRun: string;
}

const monitors: Monitor[] = [
  {
    id: 'm1',
    name: 'Checkout webhook',
    status: 'Passing',
    schedule: 'Every 5 min',
    p95: 412,
    lastRun: '2 min ago',
  },
  {
    id: 'm2',
    name: 'Stripe refund contract',
    status: 'Failing',
    schedule: 'Every 15 min',
    p95: 2840,
    lastRun: '6 min ago',
  },
  {
    id: 'm3',
    name: 'Login with SSO',
    status: 'Passing',
    schedule: 'Hourly',
    p95: 961,
    lastRun: '24 min ago',
  },
  {
    id: 'm4',
    name: 'Nightly export',
    status: 'Paused',
    schedule: 'Daily 02:00',
    p95: 15320,
    lastRun: 'Yesterday',
  },
];

const tone = { Passing: 'success', Failing: 'critical', Paused: 'neutral' } as const;

const columns: DataTableColumn<Monitor>[] = [
  { id: 'name', header: 'Monitor', cell: (row) => row.name, sortValue: (row) => row.name },
  {
    id: 'status',
    header: 'Status',
    cell: (row) => (
      <Badge tone={tone[row.status]} dot>
        {row.status}
      </Badge>
    ),
  },
  { id: 'schedule', header: 'Schedule', cell: (row) => row.schedule },
  {
    id: 'p95',
    header: 'p95',
    cell: (row) => `${row.p95.toLocaleString('en-US')} ms`,
    sortValue: (row) => row.p95,
    align: 'end',
    numeric: true,
  },
  { id: 'last', header: 'Last run', cell: (row) => row.lastRun, align: 'end' },
];

export default function HomeShowcase() {
  const { theme, contrast, density } = useSiteSettings();
  const [query, setQuery] = useState('');
  const rows = monitors.filter((row) => row.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <DesignSystemProvider theme={theme} contrast={contrast} density={density}>
      <div className="home-window">
        <Stack gap={6}>
          <PageHeader
            title="Monitors"
            description="Flows that run on a schedule and alert when they fail."
            actions={
              <ButtonLink
                href="#create"
                variant="solid"
                tone="accent"
                leading={<Plus weight="bold" />}
              >
                Create monitor
              </ButtonLink>
            }
          />
          <Grid columns={{ min: 160 }} gap={6}>
            <Stat label="Runs today" value="1,284" />
            <Stat label="Success rate" value="99.2%" change="+0.4%" trend="positive" />
            <Stat label="p95 duration" value="2.8 s" change="+40%" trend="negative" />
            <Stat label="Open incidents" value="1" />
          </Grid>
          <Stack gap={3}>
            <FilterBar
              label="Filter monitors"
              search={{ value: query, onChange: setQuery, placeholder: 'Search monitors' }}
              activeCount={query ? 1 : 0}
              onClear={() => setQuery('')}
            >
              <Button size="sm" trailing={<CaretDown />}>
                Status
              </Button>
              <Button size="sm" trailing={<CaretDown />}>
                Environment
              </Button>
            </FilterBar>
            <DataTable
              caption="Monitors"
              data={rows}
              columns={columns}
              getRowId={(row) => row.id}
              defaultSort={{ id: 'name', direction: 'ascending' }}
              empty={<Text tone="muted">No monitors match “{query}”.</Text>}
            />
          </Stack>
        </Stack>
      </div>
    </DesignSystemProvider>
  );
}
