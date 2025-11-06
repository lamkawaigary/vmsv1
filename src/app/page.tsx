export default function Home() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center p-4 bg-background">
      <section className="w-full max-w-md rounded-xl border border-black/10 bg-white p-6 text-center shadow-lg dark:border-white/15 dark:bg-black/60">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Hello world</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Centered card stays centered on resize.</p>
      </section>
    </main>
  );
}
