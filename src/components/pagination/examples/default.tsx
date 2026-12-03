import { useState } from 'react';

import { Pagination } from '@nanostackorg/design-system';

export default function Example() {
  const [page, setPage] = useState(1);
  return (
    <Pagination page={page} pageSize={50} total={1284} onPageChange={setPage} label="Runs pages" />
  );
}
