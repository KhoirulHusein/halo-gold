export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-bold text-lg ${className}`}>
      <span
        className={`
          relative inline-flex h-6 w-6 items-center justify-center rounded-full
          border-[3px] border-primary
        `}
      >
        <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full bg-foreground" />
      </span>
      <span>
        Halo<span className="text-primary">Gold</span>
      </span>
    </span>
  );
}
