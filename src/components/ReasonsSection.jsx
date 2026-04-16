import SectionTitle from './SectionTitle'
import useInView from '../hooks/useInView'

function ReasonCard({ reason, index }) {
  const { ref, isVisible } = useInView()

  return (
    <article
      ref={ref}
      className={`group rounded-[1.5rem] border border-white/80 bg-white/75 p-6 shadow-[0_18px_50px_rgba(111,67,88,0.1)] backdrop-blur transition-all duration-1000 hover:-translate-y-1 hover:shadow-[0_25px_70px_rgba(111,67,88,0.16)] ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,_rgba(249,168,212,0.22),_rgba(255,255,255,0.9),_rgba(196,181,253,0.28))] text-xl text-[#8d355f] shadow-inner">
        ❄️
      </div>
      <p className="text-lg font-medium text-[#4f2438]">{reason}</p>
    </article>
  )
}

function ReasonsSection({ reasons }) {
  return (
    <section className="px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl rounded-[2.25rem] border border-white/70 bg-[linear-gradient(180deg,_rgba(255,255,255,0.82),_rgba(255,247,237,0.9))] p-8 shadow-[0_28px_90px_rgba(111,67,88,0.1)] sm:p-10 lg:p-14">
        <SectionTitle
          eyebrow="Pequeñas grandes cosas"
          title="Lo que más me encanta de ti ❄️"
          description="Hay muchas razones para quererte, pero estas son algunas de las que siempre me sacan una sonrisa."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason, index) => (
            <ReasonCard key={reason} reason={reason} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ReasonsSection
