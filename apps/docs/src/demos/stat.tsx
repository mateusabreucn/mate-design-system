import { Stat, StatChange, StatGroup } from '@mate-ui/react';

export default function StatDemo() {
  return (
    <StatGroup>
      <Stat
        label="Sales today"
        value="$2,703"
        hint={
          <>
            <StatChange direction="up" tone="positive">
              12%
            </StatChange>{' '}
            vs yesterday
          </>
        }
      />
      <Stat label="Orders" value="23" hint="12 to pack" />
      <Stat
        label="Time to ship"
        value="4 h 10"
        hint={
          <>
            {/* Falling is good news here, so the tone is positive. */}
            <StatChange direction="down" tone="positive">
              35 min
            </StatChange>{' '}
            this week
          </>
        }
      />
    </StatGroup>
  );
}
