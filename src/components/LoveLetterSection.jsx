import SectionTitle from './SectionTitle'
import useInView from '../hooks/useInView'

function LoveLetterSection({ letterBody }) {
  const { ref, isVisible } = useInView()

  return (
    <section id="carta" className="px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          eyebrow="Palabras para ti"
          title="Una carta para ti"
          description="Un pedacito de todo lo bonito que me haces sentir y de lo mucho que significan estos 3 meses para mí."
        />

        <article
          ref={ref}
          className={`relative mt-14 overflow-hidden rounded-[2.25rem] border border-white/80 bg-white/85 p-8 shadow-[0_30px_90px_rgba(111,67,88,0.12)] backdrop-blur-xl transition-all duration-1000 sm:p-12 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="absolute -left-10 top-8 h-36 w-36 rounded-full bg-[#f9a8d4]/28 blur-3xl" />
          <div className="absolute -right-14 bottom-0 h-40 w-40 rounded-full bg-[#c4b5fd]/28 blur-3xl" />
          <div className="relative">
            <p className="mb-6 text-sm uppercase tracking-[0.35em] text-[#b8688f]">
              Para ti, con muchísimo amor ❄️
            </p>
            <div className="space-y-6 text-lg leading-9 text-[#5c3648]">
              {letterBody.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

export default LoveLetterSection
