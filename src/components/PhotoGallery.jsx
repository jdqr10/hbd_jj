import { useEffect, useState } from 'react'
import SectionTitle from './SectionTitle'
import useInView from '../hooks/useInView'

function GalleryItem({ photo, index, onClick }) {
  const { ref, isVisible } = useInView()

  const heightClass = {
    portrait: 'h-[31rem]',
    landscape: 'h-[19rem]',
    square: 'h-[23rem]',
  }[photo.aspect]

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => onClick(photo)}
      className={`group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-[1.75rem] text-left shadow-[0_24px_70px_rgba(110,68,86,0.12)] transition-all duration-1000 sm:mb-5 ${
        heightClass || 'h-[21rem]'
      } ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#3f1d2e]/70 via-[#3f1d2e]/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <p className="max-w-xs text-sm leading-6 text-white/95">{photo.caption}</p>
      </div>
    </button>
  )
}

function PhotoGallery({ photos }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null)

  useEffect(() => {
    if (!selectedPhoto) {
      document.body.style.overflow = ''
      return undefined
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setSelectedPhoto(null)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [selectedPhoto])

  return (
    <>
      <section id="galeria" className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <SectionTitle
            eyebrow="Recuerdos"
            title="Galería de recuerdos"
            description="Fotos que guardan abrazos, sonrisas, aventuras y esa sensación bonita de querer repetir cada momento contigo."
          />

          <div className="mt-14 columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3">
            {photos.map((photo, index) => (
              <GalleryItem
                key={`${photo.alt}-${index}`}
                photo={photo}
                index={index}
                onClick={setSelectedPhoto}
              />
            ))}
          </div>
        </div>
      </section>

      {selectedPhoto && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#3f1d2e]/65 p-5 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.alt}
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/40 bg-white/85 p-3 shadow-[0_30px_100px_rgba(43,20,31,0.35)]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              className="absolute right-5 top-5 z-10 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-[#7a4561] shadow-lg transition hover:bg-white"
            >
              Cerrar
            </button>
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              className="max-h-[75vh] w-full rounded-[1.5rem] object-contain"
            />
            <p className="px-4 pb-3 pt-5 text-center text-base text-[#6b4a5a]">
              {selectedPhoto.caption}
            </p>
          </div>
        </div>
      )}
    </>
  )
}

export default PhotoGallery
