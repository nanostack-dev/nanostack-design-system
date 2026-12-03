import { expect, test } from 'vitest';
import { render } from 'vitest-browser-react';

import { Grid } from '@nanostackorg/design-system';

test('renders a fixed number of columns', async () => {
  const screen = await render(
    <div style={{ width: 900 }}>
      <Grid columns={3}>
        <div>a</div>
        <div>b</div>
        <div>c</div>
      </Grid>
    </div>,
  );
  const grid = screen.container.querySelector('.ns-grid')!;
  expect(getComputedStyle(grid).gridTemplateColumns.split(' ')).toHaveLength(3);
});
