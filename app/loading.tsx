export default function Loading() {
  return (
    <div className="flex min-h-screen bg-void">
      <div className="hidden w-16 border-r border-void-border bg-void-surface md:block md:w-20" />
      <main className="flex-1 px-4 pb-24 pt-8 sm:px-8 md:pb-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="h-40 animate-pulse-soft rounded-bento border border-void-border bg-void-surface sm:col-span-2" />
          <div className="h-40 animate-pulse-soft rounded-bento border border-void-border bg-void-surface sm:col-span-2" />
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-40 animate-pulse-soft rounded-bento border border-void-border bg-void-surface"
            />
          ))}
        </div>
      </main>
    </div>
  );
}
