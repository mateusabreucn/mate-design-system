import { CopyButton, Input } from '@mate-ui/react';

export default function CopyButtonDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-4">
      <Input
        readOnly
        value="https://mate.example/launch"
        aria-label="Short link"
        end={<CopyButton value="https://mate.example/launch" size="icon-sm" className="-mr-1.5" />}
      />
      <CopyButton value="npm install @mate-ui/react" variant="outline">
        Copy install command
      </CopyButton>
    </div>
  );
}
