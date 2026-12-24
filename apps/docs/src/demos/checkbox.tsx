import { Checkbox, Label } from '@mate-ui/react';

export default function CheckboxDemo() {
  return (
    <div className="flex flex-col gap-3">
      <Label className="flex items-center gap-2.5">
        <Checkbox defaultChecked />
        Email me a weekly summary
      </Label>
      <Label className="flex items-center gap-2.5">
        <Checkbox />
        Notify me when a link expires
      </Label>
      <Label className="flex items-center gap-2.5">
        <Checkbox indeterminate />
        Select all links
      </Label>
      <Label className="flex items-center gap-2.5 text-muted-foreground">
        <Checkbox disabled />
        Unavailable on your plan
      </Label>
    </div>
  );
}
