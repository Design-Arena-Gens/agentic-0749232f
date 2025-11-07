export function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200/60 bg-white/50">
      <div className="container-base py-10 text-sm text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>? {new Date().getFullYear()} Intelliwave. Tous droits r?serv?s.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-brand-600">Confidentialit?</a>
          <a href="#" className="hover:text-brand-600">Mentions l?gales</a>
        </div>
      </div>
    </footer>
  );
}
