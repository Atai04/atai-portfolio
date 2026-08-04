export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-muted">
        <span>© {new Date().getFullYear()} Atai Beisheev — İzmir, Turkey</span>
        <span>Built with Next.js, TypeScript & Tailwind CSS</span>
      </div>
    </footer>
  );
}
