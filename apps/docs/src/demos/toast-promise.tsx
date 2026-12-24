import { Button, toast } from '@mate-ui/react';

function importLinks() {
  return new Promise<number>((resolve) => window.setTimeout(() => resolve(128), 2000));
}

/** One toast that follows a promise from loading to its result. */
export default function ToastPromiseDemo() {
  return (
    <Button
      onClick={() =>
        toast.promise(importLinks(), {
          loading: 'Importing links',
          success: (count) => `${count} links imported`,
          error: 'The import failed',
        })
      }
    >
      Import links
    </Button>
  );
}
