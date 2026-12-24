import { Button } from '@mate-ui/react';
import { ArrowRightIcon, PlusIcon } from '@phosphor-icons/react';

export default function ButtonSizesDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">
        Large
        <ArrowRightIcon />
      </Button>
      <Button size="icon-sm" variant="outline" aria-label="Add">
        <PlusIcon />
      </Button>
      <Button size="icon" variant="outline" aria-label="Add">
        <PlusIcon />
      </Button>
      <Button size="icon-lg" variant="outline" aria-label="Add">
        <PlusIcon />
      </Button>
    </div>
  );
}
