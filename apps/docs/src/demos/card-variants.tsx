import { Card, CardDescription, CardHeader, CardTitle } from '@mate-ui/react';

export default function CardVariantsDemo() {
  return (
    <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Plane</CardTitle>
          <CardDescription>A step of tone, no border. The default.</CardDescription>
        </CardHeader>
      </Card>
      <Card variant="outline">
        <CardHeader>
          <CardTitle>Outline</CardTitle>
          <CardDescription>For cards that sit on a tinted area.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
