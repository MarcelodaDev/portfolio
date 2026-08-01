export default function SectionLabel({ label }: { label: string }) {
  return (
    <div className="mb-10 flex items-center gap-4">
      <span className="font-mono text-xs tracking-widest text-accent">
        {label}
      </span>
      <span className="h-px flex-1 bg-white/10" />
    </div>
  );
}
