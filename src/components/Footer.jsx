function Footer() {
  return (
    <footer className="px-6 pb-10 pt-4 text-center sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 rounded-full border border-white/70 bg-white/70 px-6 py-4 text-sm text-[#7a4960] shadow-[0_12px_30px_rgba(111,67,88,0.08)] backdrop-blur md:flex-row">
        <p>Hecho con amor para ti ❄️</p>
        <p>Nuestro pequeño rincón en internet</p>
        <p>{new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}

export default Footer
