import useInView from '../hooks/useInView'

function SectionTitle({ eyebrow, title, description, center = true }) {
  const { ref, isVisible } = useInView()

  return (
    <div
      ref={ref}
      className={`mx-auto max-w-3xl transition-all duration-1000 ${
        center ? 'text-center' : 'text-left'
      } ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
    >
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.45em] text-[#b8688f]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-['Playfair_Display'] text-4xl leading-tight text-[#3f1d2e] sm:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-8 text-[#6b4a5a] sm:text-lg">
        {description}
      </p>
    </div>
  )
}

export default SectionTitle
