import { Badge } from '@mate-ui/react';
import { CheckIcon } from '@phosphor-icons/react';

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge>Neutral</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="success">
        <CheckIcon weight="bold" />
        Active
      </Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="destructive">Failed</Badge>
      <Badge variant="info">Beta</Badge>
    </div>
  );
}
