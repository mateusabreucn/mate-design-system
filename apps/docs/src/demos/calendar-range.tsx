import { Calendar, type CalendarRange } from '@mate-ui/react';
import * as React from 'react';

const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6;

export default function CalendarRangeDemo() {
  const [range, setRange] = React.useState<CalendarRange | null>(null);

  return (
    <Calendar
      mode="range"
      numberOfMonths={2}
      value={range}
      onValueChange={setRange}
      min={new Date()}
      isDateDisabled={isWeekend}
      className="rounded-xl bg-surface p-4"
    />
  );
}
