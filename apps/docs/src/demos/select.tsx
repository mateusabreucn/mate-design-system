import { Field, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@mate-ui/react';

const domains = [
  { value: 'mate.example', label: 'mate.example' },
  { value: 'go.mate.example', label: 'go.mate.example' },
  { value: 'links.studio', label: 'links.studio' },
];

export default function SelectDemo() {
  return (
    <Field label="Domain" className="max-w-xs">
      {/* `items` lets the trigger show the label of the selected value. */}
      <Select items={domains} defaultValue="mate.example">
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {domains.map((domain) => (
            <SelectItem key={domain.value} value={domain.value}>
              {domain.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}
