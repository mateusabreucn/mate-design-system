import { DateRangePicker, Field, type DateRange } from '@mate-ui/react';
import * as React from 'react';

export default function DateRangePickerDemo() {
  const [range, setRange] = React.useState<DateRange | null>(null);

  return (
    <Field label="Report period" className="max-w-xs">
      <DateRangePicker value={range} onValueChange={setRange} presets max={new Date()} />
    </Field>
  );
}
