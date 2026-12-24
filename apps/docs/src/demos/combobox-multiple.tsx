import { Combobox, ComboboxChips, ComboboxContent, ComboboxItem, ComboboxList, Field } from '@mate-ui/react';

interface Tag {
  value: string;
  label: string;
}

const tags: Tag[] = ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'Vite'].map(
  (label) => ({ value: label.toLowerCase(), label }),
);

export default function ComboboxMultipleDemo() {
  return (
    <Field label="Stack" description="Backspace removes the last chip." className="max-w-sm">
      <Combobox items={tags} multiple defaultValue={[tags[0]!, tags[2]!]}>
        <ComboboxChips<Tag> getLabel={(tag) => tag.label} placeholder="Add a technology" />
        <ComboboxContent>
          <ComboboxList>
            {(tag: Tag) => (
              <ComboboxItem key={tag.value} value={tag}>
                {tag.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
