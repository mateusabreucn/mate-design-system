import {
  Button,
  Field,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  toast,
} from '@mate-ui/react';
import type * as React from 'react';

const topics = { order: 'An order', product: 'A product', other: 'Something else' };

export default function FieldFormDemo() {
  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    toast.success('Message sent');
  }

  return (
    <form onSubmit={send} className="grid w-full max-w-lg gap-5 sm:grid-cols-2">
      <Field label="Name">
        <Input name="name" autoComplete="name" required />
      </Field>
      <Field label="Email">
        <Input name="email" type="email" autoComplete="email" required />
      </Field>
      <Field label="About" className="sm:col-span-2">
        <Select name="topic" defaultValue="order" items={topics}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(topics).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Message" description="We reply within one business day." className="sm:col-span-2">
        <Textarea name="message" rows={3} required />
      </Field>
      <Button type="submit" className="justify-self-start">
        Send message
      </Button>
    </form>
  );
}
