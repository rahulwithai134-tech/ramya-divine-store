'use client';

import { SessionProvider, useSession } from 'next-auth/react';
import { ReactNode, useEffect } from 'react';

import { useUserStore } from '@/store/user-store';

function SyncUserState({ children }: { children: ReactNode }) {
  const { status } = useSession();
  const setLoggedIn = useUserStore((s) => s.setLoggedIn);

  useEffect(() => {
    setLoggedIn(status === 'authenticated');
  }, [setLoggedIn, status]);

  return <>{children}</>;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <SyncUserState>{children}</SyncUserState>
    </SessionProvider>
  );
}
