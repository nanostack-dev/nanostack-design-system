import { useState } from 'react';

import { Box, Pagination, Stack } from '@nanostackorg/design-system';

export default function Example() {
  const [page, setPage] = useState(1);
  const [last, setLast] = useState(2_000_000);
  return (
    <Box maxWidth="xs">
      <Stack gap={4}>
        <Pagination
          page={page}
          pageSize={100}
          total={199_999_999}
          onPageChange={setPage}
          label="Events pages"
          pageSizeSlot={<span>100 events per page</span>}
        />
        <Pagination
          page={last}
          pageSize={100}
          total={199_999_999}
          onPageChange={setLast}
          label="Last events pages"
        />
        <Pagination
          page={1}
          pageSize={50}
          total={0}
          onPageChange={() => {}}
          label="Empty list pages"
        />
      </Stack>
    </Box>
  );
}
