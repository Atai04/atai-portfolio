export default function SectionLabel({
  address,
  title,
}: {
  address: string;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3 mb-10">
      <span className="font-mono text-xs text-amber tracking-widest">{address}</span>
      <span className="h-px flex-1 bg-line" />
      <span className="font-mono text-xs text-muted uppercase tracking-[0.2em]">
        {title}
      </span>
    </div>
  );
}
