import { useState } from 'react';

import { Pagination } from '@nanostackorg/design-system';

export default function Example() {
  const [page, setPage] = useState(3);
  return (
    <Pagination
      page={page}
      pageCount={12}
      onPageChange={setPage}
      label="Webhook deliveries pages"
    />
  );
}
