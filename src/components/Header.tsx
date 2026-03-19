export function Header() {
  return (
    <header className="absolute top-0 left-0 w-full z-10 text-center py-5 pointer-events-none"
      style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 60%, transparent 100%)' }}
    >
      <h1 className="m-0 text-3xl font-bold text-white tracking-wide drop-shadow-lg"
        style={{ fontFamily: "'Figtree Variable', sans-serif" }}
      >
        Diseño 3D — IES Albarregas
      </h1>
    </header>
  )
}
