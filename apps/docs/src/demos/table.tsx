import {
  Badge,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@mate-ui/react';

const links = [
  { slug: 'launch', clicks: 1284, status: 'Active' },
  { slug: 'pricing', clicks: 846, status: 'Active' },
  { slug: 'beta-invite', clicks: 97, status: 'Expired' },
];

export default function TableDemo() {
  return (
    <div className="w-full max-w-lg">
    <Table>
      <TableCaption>Your most visited links this month.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Link</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Clicks</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {links.map((link) => (
          <TableRow key={link.slug}>
            <TableCell className="font-mono text-[0.8125rem]">mate.example/{link.slug}</TableCell>
            <TableCell>
              <Badge variant={link.status === 'Active' ? 'success' : 'neutral'}>{link.status}</Badge>
            </TableCell>
            <TableCell className="text-right">{link.clicks.toLocaleString('en-US')}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
    </div>
  );
}
