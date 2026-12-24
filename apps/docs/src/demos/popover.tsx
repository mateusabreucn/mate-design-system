import {
  Button,
  Field,
  NumberInput,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@mate-ui/react';

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>Click limit</PopoverTrigger>
      <PopoverContent className="flex w-64 flex-col gap-3">
        <div>
          <PopoverTitle>Click limit</PopoverTitle>
          <PopoverDescription>The link turns off after this many visits.</PopoverDescription>
        </div>
        <Field>
          <NumberInput defaultValue={500} min={1} step={50} aria-label="Click limit" />
        </Field>
      </PopoverContent>
    </Popover>
  );
}
