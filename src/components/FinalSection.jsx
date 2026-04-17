const fireworks = [
  { id: 1, left: '11%', top: '18%', color: '#ffffff', delay: '0s' },
  { id: 2, left: '84%', top: '20%', color: '#fde68a', delay: '0.55s' },
  { id: 3, left: '23%', top: '72%', color: '#bfdbfe', delay: '1.1s' },
  { id: 4, left: '74%', top: '68%', color: '#fecdd3', delay: '1.65s' },
  { id: 5, left: '50%', top: '14%', color: '#fbcfe8', delay: '2.2s' },
  { id: 6, left: '50%', top: '82%', color: '#ddd6fe', delay: '2.75s' },
]

function FinalSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="px-6 pb-16 pt-24 sm:px-10 lg:px-16">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-[linear-gradient(135deg,_rgba(249,168,212,0.9),_rgba(236,72,153,0.9)_45%,_rgba(196,181,253,0.88)_100%)] px-6 py-16 text-center text-white shadow-[0_32px_100px_rgba(128,53,88,0.22)] sm:px-12 sm:py-20 lg:py-24">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {fireworks.map((firework) => (
            <span
              key={firework.id}
              aria-hidden="true"
              className="firework"
              style={{
                left: firework.left,
                top: firework.top,
                '--firework-color': firework.color,
                animationDelay: firework.delay,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-5xl">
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
          <h3 className="mx-auto mt-10 max-w-5xl font-['Playfair_Display'] text-[clamp(3.4rem,13vw,9.8rem)] font-extrabold leading-[0.9] tracking-[-0.07em] text-white drop-shadow-[0_18px_45px_rgba(93,34,69,0.28)] sm:mt-12">
            Que nuestro amor sea eterno❄️
          </h3>
          <button
            type="button"
            onClick={scrollToTop}
            className="mt-12 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#a23468] shadow-[0_16px_40px_rgba(255,255,255,0.22)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(255,255,255,0.32)]"
          >
            Volver a nuestra historia
          </button>
        </div>
      </div>
    </section>
  )
}

export default FinalSection
