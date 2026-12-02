import { Grid, Stat } from '@nanostackorg/design-system';

export default function Example() {
  return (
    <Grid columns={{ min: 160 }} gap={6}>
      <Stat
        label="Webhook deliveries to every connected account endpoint"
        value="12,847,302,118"
        change="+1,204.5%"
        trend="positive"
      />
      <Stat label="Median time to first byte" value="—" description="No runs in the last 7 days" />
    </Grid>
  );
}
