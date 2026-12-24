import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Field,
  Input,
  toast,
} from '@mate-ui/react';
import * as React from 'react';

export default function DialogFormDemo() {
  const [open, setOpen] = React.useState(false);
  const [saving, setSaving] = React.useState(false);

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget).get('name'));
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSaving(false);
    setOpen(false);
    toast.success(`Renamed to ${name}`);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" />}>Rename store</DialogTrigger>
      <DialogContent>
        <form onSubmit={save} className="contents">
          <DialogHeader>
            <DialogTitle>Rename store</DialogTitle>
            <DialogDescription>Customers see this name on receipts.</DialogDescription>
          </DialogHeader>
          <Field label="Name">
            <Input name="name" defaultValue="North Store" required />
          </Field>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              Rename
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
