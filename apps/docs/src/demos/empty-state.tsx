import { Button, EmptyState } from '@mate-ui/react';
import { LinkSimpleIcon, PlusIcon } from '@phosphor-icons/react';

export default function EmptyStateDemo() {
  return (
    <EmptyState
      icon={<LinkSimpleIcon />}
      title="No links yet"
      description="Links you shorten show up here, with their click counts."
    >
      <Button>
        <PlusIcon />
        Create link
      </Button>
    </EmptyState>
  );
}
