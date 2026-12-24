import { Button, CommandDialog, Kbd, toast } from '@mate-ui/react';
import * as React from 'react';

export default function CommandDialogDemo() {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Jump to
        <Kbd>Ctrl J</Kbd>
      </Button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        shortcut="j"
        placeholder="Search customers"
        groups={[
          {
            label: 'Customers',
            items: ['Joana Prates', 'Rafael Teixeira', 'Lúcia Hoffmann'].map((name) => ({
              value: name,
              label: name,
              onSelect: () => toast(name),
            })),
          },
        ]}
      />
    </>
  );
}
