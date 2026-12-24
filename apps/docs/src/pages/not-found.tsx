import { Button, EmptyState } from '@mate-ui/react';
import { CompassIcon } from '@phosphor-icons/react';
import { Link } from 'react-router';
import { useSite } from '../site/site-locale';

export function NotFound() {
  const { t } = useSite();
  return (
    <div className="mx-auto flex min-h-[60dvh] max-w-7xl items-center justify-center px-4">
      <EmptyState icon={<CompassIcon />} title={t.docs.notFound} description={t.docs.notFoundHint}>
        <Button render={<Link to="/" />}>{t.docs.backHome}</Button>
      </EmptyState>
    </div>
  );
}
