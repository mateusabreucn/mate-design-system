import { Input } from '@mate-ui/react';

export default function InputSizesDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Input size="sm" placeholder="Small, 32px" aria-label="Small" />
      <Input size="md" placeholder="Medium, 36px" aria-label="Medium" />
      <Input size="lg" placeholder="Large, 44px" aria-label="Large" />
    </div>
  );
}
