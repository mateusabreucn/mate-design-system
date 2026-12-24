import { Avatar, AvatarFallback } from '@mate-ui/react';

export default function AvatarShapeDemo() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarFallback>NS</AvatarFallback>
      </Avatar>
      <Avatar shape="circle">
        <AvatarFallback>HS</AvatarFallback>
      </Avatar>
    </div>
  );
}
