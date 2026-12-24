import {
  Badge,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@mate-ui/react';

export default function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>mate.example/launch</CardTitle>
        <CardDescription>Points to your product launch page.</CardDescription>
        <CardAction>
          <Badge variant="success">Active</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-muted-foreground">Clicks</dt>
            <dd className="type-display text-2xl">1,284</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Created</dt>
            <dd className="type-display text-2xl">Mar 4</dd>
          </div>
        </dl>
      </CardContent>
      <CardFooter>
        <Button size="sm">Open</Button>
        <Button size="sm" variant="ghost">
          Edit
        </Button>
      </CardFooter>
    </Card>
  );
}
