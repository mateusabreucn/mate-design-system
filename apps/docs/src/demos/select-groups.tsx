import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@mate-ui/react';

const groups = [
  { label: 'Americas', zones: ['São Paulo (GMT-3)', 'New York (GMT-5)', 'Mexico City (GMT-6)'] },
  { label: 'Europe', zones: ['Lisbon (GMT+0)', 'Madrid (GMT+1)', 'Berlin (GMT+1)'] },
];

export default function SelectGroupsDemo() {
  return (
    <Select>
      <SelectTrigger className="w-64" aria-label="Time zone">
        <SelectValue placeholder="Choose a time zone" />
      </SelectTrigger>
      <SelectContent>
        {groups.map((group, index) => (
          <SelectGroup key={group.label}>
            {index > 0 && <SelectSeparator />}
            <SelectLabel>{group.label}</SelectLabel>
            {group.zones.map((zone) => (
              <SelectItem key={zone} value={zone}>
                {zone}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  );
}
