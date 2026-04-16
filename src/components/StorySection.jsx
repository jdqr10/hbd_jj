import SectionTitle from './SectionTitle'
import useInView from '../hooks/useInView'

function StoryCard({ item, index }) {
  const { ref, isVisible } = useInView()

  return (
    <article
      ref={ref}
      className={`rounded-[1.75rem] border border-white/80 bg-white/80 p-7 shadow-[0_20px_60px_rgba(111,67,88,0.1)] backdrop-blur transition-all duration-1000 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(111,67,88,0.15)] ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,_rgba(249,168,212,0.22),_rgba(196,181,253,0.28))] text-2xl text-[#8d355f] shadow-inner">
        {item.icon}
      </div>
      <h3 className="font-['Playfair_Display'] text-2xl text-[#3f1d2e]">
        {item.title}
      </h3>
      <p className="mt-4 text-base leading-8 text-[#6b4a5a]">
        {item.description}
      </p>
    </article>
  )
}

function StorySection({ items }) {
  return (
    <section id="nuestra-historia" className="px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="Capítulos bonitos"
          title="Nuestra historia"
          description="Cada instante contigo ha hecho que estos 3 meses se sientan demasiado especiales."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => (
            <StoryCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default StorySection
