import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarLayout,
  SidebarTrigger,
} from '@mate-ui/react';
import { GearIcon, HouseIcon, PackageIcon, ReceiptIcon } from '@phosphor-icons/react';
import * as React from 'react';

const pages = [
  { id: 'home', label: 'Home', icon: <HouseIcon /> },
  { id: 'orders', label: 'Orders', icon: <ReceiptIcon />, badge: 12 },
  { id: 'products', label: 'Products', icon: <PackageIcon /> },
];

export default function SidebarDemo() {
  const [page, setPage] = React.useState('orders');
  const item = (id: string) => ({
    href: `#${id}`,
    active: page === id,
    onClick: (event: React.MouseEvent) => {
      event.preventDefault();
      setPage(id);
    },
  });

  return (
    <SidebarLayout className="min-h-96 w-full">
      <Sidebar className="h-96">
        <SidebarHeader className="text-sm font-medium">North Store</SidebarHeader>
        <SidebarContent aria-label="Main">
          <SidebarGroup label="Store">
            {pages.map(({ id, label, icon, badge }) => (
              <SidebarItem key={id} {...item(id)} icon={icon} badge={badge}>
                {label}
              </SidebarItem>
            ))}
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter className="px-2">
          <ul className="w-full">
            <SidebarItem {...item('settings')} icon={<GearIcon />}>
              Settings
            </SidebarItem>
          </ul>
        </SidebarFooter>
      </Sidebar>
      <div className="flex-1 p-4">
        <SidebarTrigger className="-ml-2" />
        <p className="text-sm text-muted-foreground">Page: {page}</p>
      </div>
    </SidebarLayout>
  );
}
