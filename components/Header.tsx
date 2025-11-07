import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-slate-200/60">
      <div className="container-base flex h-16 items-center justify-between">
        <Link href="#" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-brand-500 via-fuchsia-500 to-cyan-500" />
          <span className="font-semibold">Intelliwave</span>
        </Link>
        <nav className="hidden sm:flex items-center gap-6 text-sm">
          <Link href="#services" className="hover:text-brand-600">Services</Link>
          <Link href="#process" className="hover:text-brand-600">M?thode</Link>
          <Link href="#pricing" className="hover:text-brand-600">Tarifs</Link>
          <Link href="#faq" className="hover:text-brand-600">FAQ</Link>
          <Link href="#contact" className="btn-primary text-sm">Parler ? un expert</Link>
        </nav>
      </div>
    </header>
  );
}
