import { useState } from 'react'
import SectionTitle from './SectionTitle'
import useInView from '../hooks/useInView'

function FlipCard({ moment, index, activeIndex, setActiveIndex }) {
  const { ref, isVisible } = useInView()
  const isActive = activeIndex === index

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => setActiveIndex(isActive ? null : index)}
      className={`group h-56 [perspective:1200px] transition-all duration-1000 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
      aria-pressed={isActive}
    >
      <div
        className={`relative h-full w-full rounded-[1.75rem] transition-transform duration-700 [transform-style:preserve-3d] ${
          isActive ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        <div className="absolute inset-0 flex h-full w-full [backface-visibility:hidden] flex-col justify-between rounded-[1.75rem] border border-white/80 bg-white/80 p-6 text-left shadow-[0_20px_60px_rgba(111,67,88,0.12)]">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,_rgba(249,168,212,0.22),_rgba(196,181,253,0.26))] text-lg text-[#8d355f]">
            ❄️
          </span>
          <div>
            <h3 className="font-['Playfair_Display'] text-2xl text-[#3f1d2e]">
              {moment.front}
            </h3>
            <p className="mt-4 text-sm uppercase tracking-[0.3em] text-[#b8688f]">
              Toca para descubrirlo
            </p>
          </div>
        </div>

        <div className="absolute inset-0 flex h-full w-full [backface-visibility:hidden] [transform:rotateY(180deg)] flex-col justify-between rounded-[1.75rem] border border-white/80 bg-[linear-gradient(180deg,_rgba(236,72,153,0.95),_rgba(196,181,253,0.9))] p-6 text-left text-white shadow-[0_24px_70px_rgba(111,67,88,0.2)]">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-lg">
            ♡
          </span>
          <p className="text-lg leading-8">{moment.back}</p>
        </div>
      </div>
    </button>
  )
}

function FavoriteMomentsSection({ moments }) {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <section className="px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="Pequeños tesoros"
          title="Nuestros momentos favoritos"
          description="Cada tarjeta guarda un pedacito de lo bonito que hemos vivido y de lo mucho que significa para mí."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {moments.map((moment, index) => (
            <FlipCard
              key={moment.front}
              moment={moment}
              index={index}
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FavoriteMomentsSection
