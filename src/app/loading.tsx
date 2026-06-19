export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-bg">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-3 border-brand-border border-t-brand-primary rounded-full animate-spin" />
        <p className="text-brand-muted text-sm font-medium">Loading...</p>
      </div>
    </div>
  );
}
