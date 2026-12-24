import { Button, Stepper } from '@mate-ui/react';
import * as React from 'react';

const steps = [{ title: 'Store' }, { title: 'Products' }, { title: 'Review' }];

export default function StepperDemo() {
  const [current, setCurrent] = React.useState(1);
  const done = current === steps.length;

  return (
    <div className="flex w-full max-w-lg flex-col gap-8">
      <Stepper steps={steps} current={current} />
      <div className="flex justify-between">
        <Button variant="ghost" disabled={current === 0} onClick={() => setCurrent(current - 1)}>
          Back
        </Button>
        <Button disabled={done} onClick={() => setCurrent(current + 1)}>
          {current >= steps.length - 1 ? 'Finish' : 'Next'}
        </Button>
      </div>
    </div>
  );
}
