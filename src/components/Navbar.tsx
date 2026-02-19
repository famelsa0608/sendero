export default function Navbar() {
  return (
    <header className="glass flex items-center justify-between px-6 py-4 mb-10">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600" />
        <h1 className="text-xl font-semibold tracking-wide">Sendora</h1>
      </div>

      {/* Menu */}
      <nav className="flex gap-6 text-white/70">
        <a href="/" className="hover:text-white">
          Tools
        </a>
        <a href="/pricing" className="hover:text-white">
          Pricing
        </a>
        <a href="/login" className="hover:text-white">
          Login
        </a>
      </nav>
    </header>
  );
}
