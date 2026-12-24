import { Pagination } from '@mate-ui/react';
import * as React from 'react';

export default function PaginationDemo() {
  const [page, setPage] = React.useState(4);

  return <Pagination page={page} pageCount={24} onPageChange={setPage} />;
}
