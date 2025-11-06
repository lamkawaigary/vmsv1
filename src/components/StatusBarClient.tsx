'use client';

import { useDatabaseConnection } from '@/hooks/useDatabaseConnection';
import { StatusBar } from './StatusBar';

export default function StatusBarClient({ build }: { build: string }) {
  const connected = useDatabaseConnection();
  return <StatusBar connected={connected} build={build} />;
}