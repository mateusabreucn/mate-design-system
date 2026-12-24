import { Code, Heading, Kbd, Lead, Text } from '@mate-ui/react';

export default function TypographyDemo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <Heading level={1} size="h1">
        The quiet part, out loud
      </Heading>
      <Lead>A lead paragraph introduces the page in one or two sentences.</Lead>
      <Text>
        Body text is set in the sans face. Use <Code>tone="muted"</Code> for secondary copy, and press{' '}
        <Kbd>Ctrl</Kbd> <Kbd>K</Kbd> to see how keys are shown.
      </Text>
      <Text size="sm" tone="muted">
        Small muted text, for captions and help.
      </Text>
    </div>
  );
}
