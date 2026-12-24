import { Avatar, AvatarFallback } from '@mate-ui/react';

const people = ['Marina Costa', 'Diego Ruiz', 'Hana Sato'];

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('');
}

export default function AvatarDemo() {
  return (
    <div className="flex items-center gap-6">
      <Avatar size="sm">
        <AvatarFallback>MC</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>DR</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>HS</AvatarFallback>
      </Avatar>
      <div className="flex -space-x-2">
        {people.map((name) => (
          <Avatar key={name} className="ring-2 ring-background" title={name}>
            <AvatarFallback>{initials(name)}</AvatarFallback>
          </Avatar>
        ))}
      </div>
    </div>
  );
}
