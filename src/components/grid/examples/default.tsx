import { Grid, Stat } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Grid columns={{ min: 200 }} gap={4}>
      <Stat label="Success rate" value="99.2%" />
      <Stat label="p95 duration" value="4.12 s" />
      <Stat label="Runs today" value="1,284" />
    </Grid>
  );
}
