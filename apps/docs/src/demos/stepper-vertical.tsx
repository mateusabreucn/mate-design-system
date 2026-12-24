import { Stepper } from '@mate-ui/react';

export default function StepperVerticalDemo() {
  return (
    <Stepper
      orientation="vertical"
      current={2}
      steps={[
        { title: 'Order placed', description: 'Monday, 9:14 am' },
        { title: 'Packed', description: 'Monday, 2:40 pm' },
        { title: 'On its way', description: 'Arrives by Thursday' },
        { title: 'Delivered' },
      ]}
    />
  );
}
