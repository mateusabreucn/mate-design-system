import { Button } from '@mate-ui/react';
import * as React from 'react';

export default function ButtonLoadingDemo() {
  const [loading, setLoading] = React.useState(false);

  function save() {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 1800);
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button loading={loading} onClick={save}>
        Save changes
      </Button>
      {/* `render` turns the button into any element, here a link. */}
      <Button variant="outline" render={<a href="#top" />}>
        Rendered as a link
      </Button>
    </div>
  );
}
