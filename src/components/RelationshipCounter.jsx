import SectionTitle from './SectionTitle'
import useRelationshipTimer from '../hooks/useRelationshipTimer'

const relationshipDate = '2026-01-17T00:00:00'

function CounterCard({ label, value }) {
  return (
    <div className="group relative overflow-hidden rounded-[1.75rem] border border-white/80 bg-white/80 p-5 text-center shadow-[0_18px_50px_rgba(111,67,88,0.12)] backdrop-blur transition duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(111,67,88,0.18)]">
      <div className="absolute inset-x-6 top-0 h-16 rounded-full bg-[#f9a8d4]/20 blur-2xl transition duration-500 group-hover:bg-[#c4b5fd]/25" />
      <p
        key={value}
        className="relative text-4xl font-semibold text-[#ec4899] animate-[numberGlow_550ms_ease]"
      >
        {String(value).padStart(2, '0')}
      </p>
      <p className="relative mt-3 text-sm uppercase tracking-[0.35em] text-[#9b6f81]">
        {label}
      </p>
    </div>
  )
}

function RelationshipCounter() {
  const timer = useRelationshipTimer(relationshipDate)
  const infoText =
    timer.mode === 'since'
      ? 'Desde el 17 de enero de 2026 comenzó algo muy bonito para mí.'
      : 'Todavía falta un poquito para ese día, pero ya se siente especial en mi corazón.'

  return (
    <section id="contador" className="px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.25rem] border border-white/70 bg-[linear-gradient(180deg,_rgba(255,255,255,0.88),_rgba(255,241,242,0.85)_60%,_rgba(255,247,237,0.92))] p-8 shadow-[0_30px_90px_rgba(106,64,84,0.14)] backdrop-blur-xl sm:p-10 lg:p-14">
        <SectionTitle
          eyebrow="Contador en tiempo real"
          title="Desde nuestra primera charla ❄️"
          description={infoText}
        />

        <p className="mt-6 text-center text-sm uppercase tracking-[0.35em] text-[#b8688f]">
          {timer.mode === 'since' ? 'Tiempo transcurrido' : 'Cuenta regresiva'}
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <CounterCard label="Años" value={timer.years} />
          <CounterCard label="Meses" value={timer.months} />
          <CounterCard label="Días" value={timer.days} />
          <CounterCard label="Horas" value={timer.hours} />
          <CounterCard label="Minutos" value={timer.minutes} />
          <CounterCard label="Segundos" value={timer.seconds} />
        </div>
      </div>
    </section>
  )
}

export default RelationshipCounter
