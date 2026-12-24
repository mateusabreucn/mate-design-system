import { Toggle, ToggleGroup } from '@mate-ui/react';
import { ListIcon, SquaresFourIcon, TextBIcon, TextItalicIcon, TextUnderlineIcon } from '@phosphor-icons/react';
import * as React from 'react';

export default function ToggleGroupDemo() {
  const [view, setView] = React.useState(['list']);

  return (
    <div className="flex flex-col items-center gap-5">
      <ToggleGroup
        value={view}
        // Ignore the empty value so one option always stays selected.
        onValueChange={(next) => next.length > 0 && setView(next)}
        aria-label="View"
      >
        <Toggle value="list">
          <ListIcon />
          List
        </Toggle>
        <Toggle value="grid">
          <SquaresFourIcon />
          Grid
        </Toggle>
      </ToggleGroup>

      <ToggleGroup multiple defaultValue={['bold']} aria-label="Formatting">
        <Toggle value="bold" aria-label="Bold">
          <TextBIcon />
        </Toggle>
        <Toggle value="italic" aria-label="Italic">
          <TextItalicIcon />
        </Toggle>
        <Toggle value="underline" aria-label="Underline">
          <TextUnderlineIcon />
        </Toggle>
      </ToggleGroup>
    </div>
  );
}
