import { Spinner } from '@mate-ui/react';
import * as React from 'react';
import { Outlet } from 'react-router';
import { SidebarNav } from '../site/sidebar-nav';

export function DocsLayout() {
  return (
    <div className="mx-auto flex w-full max-w-7xl gap-12 px-4 sm:px-6">
      <aside className="sticky top-0 hidden h-[100cqh] w-48 shrink-0 overflow-y-auto py-8 [scrollbar-width:thin] md:block">
        <SidebarNav />
      </aside>
      <main className="min-w-0 flex-1 py-8 md:py-9">
        <React.Suspense fallback={<Spinner />}>
          <Outlet />
        </React.Suspense>
      </main>
    </div>
  );
}
