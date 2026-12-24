import { CopyButton } from '@mate-ui/react';

/**
 * `value` can be a function, so a secret is only read when the user asks.
 * `clearAfter` wipes the clipboard again, as password managers do.
 */
export default function CopyButtonSecretDemo() {
  return (
    <CopyButton value={() => 'correct horse battery staple'} clearAfter={15_000} variant="outline">
      Copy password, clear after 15s
    </CopyButton>
  );
}
