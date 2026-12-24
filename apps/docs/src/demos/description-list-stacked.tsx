import { DescriptionItem, DescriptionList } from '@mate-ui/react';

export default function DescriptionListStackedDemo() {
  return (
    <DescriptionList layout="stacked" className="max-w-lg gap-x-8 sm:grid-cols-3 sm:divide-y-0">
      <DescriptionItem term="Created">March 4</DescriptionItem>
      <DescriptionItem term="Owner">Hana Sato</DescriptionItem>
      <DescriptionItem term="Region">São Paulo</DescriptionItem>
    </DescriptionList>
  );
}
