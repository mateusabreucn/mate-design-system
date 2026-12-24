import { Input, Kbd } from '@mate-ui/react';
import { MagnifyingGlassIcon } from '@phosphor-icons/react';

export default function InputDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input placeholder="Plain input" aria-label="Plain input" />
      <Input
        start={<MagnifyingGlassIcon />}
        end={<Kbd>/</Kbd>}
        placeholder="Search links"
        aria-label="Search links"
      />
      <Input
        start={<span className="text-muted-foreground">mate.example/</span>}
        placeholder="custom-slug"
        aria-label="Custom slug"
      />
      <Input disabled defaultValue="Disabled" aria-label="Disabled input" />
    </div>
  );
}
