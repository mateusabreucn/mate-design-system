import { Command, toast } from '@mate-ui/react';
import { GearIcon, PackageIcon, PlusIcon, ReceiptIcon } from '@phosphor-icons/react';

const run = (label: string) => () => toast(label);

export default function CommandDemo() {
  return (
    <Command
      className="w-full max-w-md rounded-xl border border-border"
      placeholder="Search actions"
      groups={[
        {
          label: 'Create',
          items: [
            { value: 'new-order', label: 'New order', icon: <PlusIcon />, hint: 'N', onSelect: run('New order') },
            { value: 'new-product', label: 'New product', icon: <PackageIcon />, onSelect: run('New product') },
          ],
        },
        {
          label: 'Go to',
          items: [
            { value: 'orders', label: 'Orders', icon: <ReceiptIcon />, onSelect: run('Orders') },
            {
              value: 'settings',
              label: 'Settings',
              keywords: 'preferences account billing',
              icon: <GearIcon />,
              onSelect: run('Settings'),
            },
          ],
        },
      ]}
    />
  );
}
