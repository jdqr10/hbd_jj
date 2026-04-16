function HeroSection({ photo }) {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative isolate overflow-hidden px-6 pb-24 pt-24 sm:px-10 lg:px-16 lg:pb-32 lg:pt-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative z-10">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-[#b8688f] shadow-sm backdrop-blur">
            3 meses contigo
          </p>
          <h1 className="font-['Playfair_Display'] text-5xl leading-tight text-[#3f1d2e] sm:text-6xl lg:text-7xl">
            Felices 3 meses,
            <span className="block text-[#ec4899]">mi amor ❄️</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6b4a5a] sm:text-xl">
            Tres meses llenos de momentos bonitos, risas, aventuras y recuerdos
            que quiero seguir construyendo contigo.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => scrollToSection('nuestra-historia')}
              className="rounded-full bg-[#ec4899] px-7 py-4 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(236,72,153,0.3)] transition duration-300 hover:-translate-y-1 hover:bg-[#df2d87]"
            >
              Ver nuestra historia
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('carta')}
              className="rounded-full border border-[#ec4899]/20 bg-white/80 px-7 py-4 text-sm font-semibold text-[#8d355f] shadow-[0_12px_40px_rgba(133,85,103,0.1)] transition duration-300 hover:-translate-y-1 hover:border-[#ec4899]/40 hover:bg-white"
            >
              Leer mi mensaje para ti
            </button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-[#f9a8d4]/40 blur-3xl" />
          <div className="absolute -bottom-8 right-2 h-44 w-44 rounded-full bg-[#c4b5fd]/40 blur-3xl" />
          <div className="absolute right-4 top-0 rounded-full border border-white/65 bg-white/65 px-4 py-2 text-sm text-[#8d355f] shadow-lg backdrop-blur">
            Mi lugar favorito: contigo ❄️
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/55 p-3 shadow-[0_28px_90px_rgba(92,48,71,0.2)] backdrop-blur-xl">
            <div className="absolute inset-x-10 top-3 h-14 rounded-full bg-white/70 blur-2xl" />
            <img
              src={photo.src}
              alt={photo.alt}
              className="relative h-[460px] w-full rounded-[1.5rem] object-cover object-center shadow-[0_12px_40px_rgba(96,52,74,0.18)] sm:h-[540px]"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
