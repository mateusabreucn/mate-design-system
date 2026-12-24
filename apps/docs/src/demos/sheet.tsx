import {
  Button,
  Field,
  Input,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  Textarea,
} from '@mate-ui/react';

export default function SheetDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Sheet>
        <SheetTrigger render={<Button variant="outline" />}>Edit link</SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit link</SheetTitle>
            <SheetDescription>Changes apply as soon as you save.</SheetDescription>
          </SheetHeader>
          <Field label="Destination">
            <Input defaultValue="https://example.com/launch" />
          </Field>
          <Field label="Note" optional>
            <Textarea />
          </Field>
          <SheetFooter>
            <SheetClose render={<Button variant="ghost" />}>Cancel</SheetClose>
            <SheetClose render={<Button />}>Save</SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <Sheet>
        <SheetTrigger render={<Button variant="ghost" />}>From the bottom</SheetTrigger>
        <SheetContent side="bottom">
          <SheetHeader>
            <SheetTitle>Share link</SheetTitle>
            <SheetDescription>Bottom sheets suit short actions on phones.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </div>
  );
}
