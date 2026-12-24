import { Badge } from '@mate-ui/react';

export default function BadgeMarkerDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Badge variant="success" marker>
        Delivered
      </Badge>
      <Badge variant="info" marker>
        Shipped
      </Badge>
      <Badge variant="warning" marker>
        Packing
      </Badge>
      <Badge variant="destructive" marker>
        Canceled
      </Badge>
    </div>
  );
}
