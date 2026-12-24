import { Heading, Lead } from '@mate-ui/react';

export function PageHeader({ title, lead, children }: { title: string; lead: string; children?: React.ReactNode }) {
  return (
    <header className="mb-9 flex max-w-2xl flex-col gap-2">
      <Heading level={1} size="h1">
        {title}
      </Heading>
      <Lead>{lead}</Lead>
      {children}
    </header>
  );
}
