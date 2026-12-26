/** شكل مبدئي للصفحة لحد ما المحتوى يوصل */
export function PageSkeleton() {
  return (
    <div
      aria-busy="true"
      className="container-page min-h-screen animate-pulse space-y-6 py-12"
    >
      <div className="h-9 w-64 rounded-lg bg-muted" />
      <div className="h-5 w-full max-w-md rounded-lg bg-muted" />
      <div className="h-24 rounded-2xl bg-muted" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-72 rounded-2xl bg-muted" />
        ))}
      </div>
    </div>
  );
}
