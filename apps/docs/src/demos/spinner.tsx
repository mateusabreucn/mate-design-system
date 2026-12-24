import { Spinner } from '@mate-ui/react';

export default function SpinnerDemo() {
  return (
    <div className="flex items-center gap-6">
      <Spinner />
      <Spinner className="size-6 text-muted-foreground" />
      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
        <Spinner label="Syncing vault" />
        Syncing vault
      </span>
    </div>
  );
}
