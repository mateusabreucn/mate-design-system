import { Badge, CopyButton, DescriptionItem, DescriptionList } from '@mate-ui/react';

export default function DescriptionListDemo() {
  return (
    <DescriptionList className="w-full max-w-lg">
      <DescriptionItem term="Order" action={<CopyButton value="1048" size="icon-sm" />}>
        1048
      </DescriptionItem>
      <DescriptionItem term="Status">
        <Badge variant="info" marker>
          Shipped
        </Badge>
      </DescriptionItem>
      <DescriptionItem term="Address">Rua dos Andradas 1204, Porto Alegre</DescriptionItem>
      <DescriptionItem term="Paid with">Visa ending in 4242</DescriptionItem>
    </DescriptionList>
  );
}
