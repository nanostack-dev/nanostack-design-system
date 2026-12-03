import { Grid, Stat } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Grid columns={{ min: 160 }} gap={6}>
      <Stat label="Runs today" value="1,284" />
      <Stat label="Success rate" value="99.2%" change="+0.4%" trend="positive" />
      <Stat label="p95 duration" value="2.8 s" change="+40%" trend="negative" />
      <Stat label="Open incidents" value="0" />
    </Grid>
  );
}
