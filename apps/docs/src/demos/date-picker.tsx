import { DatePicker, Field } from '@mate-ui/react';
import * as React from 'react';

export default function DatePickerDemo() {
  const [date, setDate] = React.useState<Date | null>(null);

  return (
    <Field
      label="Expires"
      description={date ? date.toDateString() : 'Type a date, or open the calendar.'}
      className="max-w-xs"
    >
      <DatePicker value={date} onValueChange={setDate} presets min={new Date()} name="expires" />
    </Field>
  );
}
