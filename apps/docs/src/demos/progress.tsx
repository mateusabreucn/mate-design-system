import { Progress, ProgressLabel, ProgressValue } from '@mate-ui/react';

export default function ProgressDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Progress value={62}>
        <ProgressLabel>Storage</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress value={88}>
        <ProgressLabel>Profile strength</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress value={null} aria-label="Importing links" />
    </div>
  );
}
