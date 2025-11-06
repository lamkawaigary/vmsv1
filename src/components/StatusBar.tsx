export type StatusBarProps = {
  connected: boolean;
  build: string;
};

export function StatusBar({ connected, build }: StatusBarProps) {
  return (
    <div className="fixed bottom-4 right-4 flex items-center gap-3 rounded-xl border border-black/10 bg-white/90 px-4 py-2 text-sm shadow-lg backdrop-blur dark:border-white/15 dark:bg-black/60">
      <span
        aria-live="polite"
        className={connected ? 'font-medium text-green-600' : 'font-medium text-red-600'}
      >
        {connected ? 'Connected' : 'Disconnected'}
      </span>
      <span className="text-zinc-600 dark:text-zinc-400">Build {build}</span>
    </div>
  );
}