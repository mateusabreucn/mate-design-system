import { Calendar } from '@mate-ui/react';
import * as React from 'react';

export default function CalendarDemo() {
  const [date, setDate] = React.useState<Date | null>(new Date());

  return <Calendar value={date} onValueChange={setDate} className="rounded-xl bg-surface p-4" />;
}
