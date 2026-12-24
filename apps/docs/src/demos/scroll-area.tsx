import { ScrollArea } from '@mate-ui/react';

const events = Array.from({ length: 24 }, (_, index) => `Click from visitor ${index + 1}`);

export default function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-56 w-full max-w-xs rounded-lg bg-surface">
      <ul className="p-4 text-sm">
        {events.map((event) => (
          <li key={event} className="border-b border-border py-2 last:border-0">
            {event}
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
}
