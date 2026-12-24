import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  type SortDirection,
} from '@mate-ui/react';
import * as React from 'react';

const products = [
  { name: 'Ruled notebook', stock: 18 },
  { name: 'Kraft envelope', stock: 64 },
  { name: 'Drawing pen', stock: 41 },
];
type Column = 'name' | 'stock';

export default function TableSortDemo() {
  const [sort, setSort] = React.useState<{ column: Column; direction: 'asc' | 'desc' }>({
    column: 'stock',
    direction: 'asc',
  });

  const rows = products.toSorted((a, b) => {
    const order = sort.column === 'name' ? a.name.localeCompare(b.name) : a.stock - b.stock;
    return sort.direction === 'asc' ? order : -order;
  });
  const head = (column: Column): { sort: SortDirection; onSort: () => void } => ({
    sort: sort.column === column ? sort.direction : 'none',
    onSort: () =>
      setSort({
        column,
        direction: sort.column === column && sort.direction === 'asc' ? 'desc' : 'asc',
      }),
  });

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead {...head('name')}>Product</TableHead>
          <TableHead {...head('stock')} className="text-right">
            In stock
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((product) => (
          <TableRow key={product.name}>
            <TableCell className="font-medium">{product.name}</TableCell>
            <TableCell className="text-right">{product.stock}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
