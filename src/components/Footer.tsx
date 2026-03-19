export function Footer() {
  return (
    <footer className="absolute bottom-0 left-0 w-full z-10 text-center pb-6 pt-10 pointer-events-none"
      style={{ background: 'linear-gradient(0deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)' }}
    >
      <p className="m-0 text-sm text-white/70 tracking-widest uppercase animate-bounce">
        ↓ Scroll para explorar ↓
      </p>
    </footer>
  )
}
