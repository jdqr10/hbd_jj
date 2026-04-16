function FinalSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="px-6 pb-16 pt-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-[linear-gradient(135deg,_rgba(249,168,212,0.9),_rgba(236,72,153,0.9)_45%,_rgba(196,181,253,0.88)_100%)] px-8 py-16 text-center text-white shadow-[0_32px_100px_rgba(128,53,88,0.22)] sm:px-12">
        <div className="mx-auto max-w-3xl">
          <p className="mb-5 text-sm uppercase tracking-[0.45em] text-white/85">
            Nuestro cierre favorito ❄️
          </p>
          <h2 className="font-['Playfair_Display'] text-4xl leading-tight sm:text-5xl">
            Gracias por estos 3 meses ❄️
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/90">
            Y ojalá sean muchísimos más, porque contigo todo se siente más
            bonito.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="mt-10 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#a23468] shadow-[0_16px_40px_rgba(255,255,255,0.22)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(255,255,255,0.32)]"
          >
            Volver a nuestra historia
          </button>
        </div>
      </div>
    </section>
  )
}

export default FinalSection
