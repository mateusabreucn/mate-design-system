import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList, Field } from '@mate-ui/react';

const countries = [
  'Argentina',
  'Brazil',
  'Canada',
  'Chile',
  'Colombia',
  'France',
  'Germany',
  'Japan',
  'Mexico',
  'Portugal',
  'Spain',
  'United States',
  'Uruguay',
].map((name) => ({ value: name.toLowerCase().replaceAll(' ', '-'), label: name }));

export default function ComboboxDemo() {
  return (
    <Field label="Country" className="max-w-xs">
      <Combobox items={countries}>
        <ComboboxInput placeholder="Search a country" />
        <ComboboxContent>
          <ComboboxList>
            {(country: (typeof countries)[number]) => (
              <ComboboxItem key={country.value} value={country}>
                {country.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
