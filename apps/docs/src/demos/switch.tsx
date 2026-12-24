import { Label, Switch } from '@mate-ui/react';

export default function SwitchDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <Label className="flex items-center justify-between gap-6">
        Count clicks
        <Switch defaultChecked />
      </Label>
      <Label className="flex items-center justify-between gap-6">
        Password protect
        <Switch />
      </Label>
      <Label className="flex items-center justify-between gap-6 text-muted-foreground">
        Custom domain
        <Switch disabled />
      </Label>
    </div>
  );
}
