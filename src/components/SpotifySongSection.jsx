import SectionTitle from './SectionTitle'

const spotifyEmbedUrl =
  'https://open.spotify.com/embed/track/0tA3qKvfkSuVMZuzdRscJ9?utm_source=generator'

function SpotifySongSection() {
  return (
    <section className="px-6 py-24 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[2.25rem] border border-white/70 bg-[linear-gradient(135deg,_rgba(249,168,212,0.18),_rgba(255,255,255,0.86)_40%,_rgba(196,181,253,0.22))] p-8 shadow-[0_28px_90px_rgba(111,67,88,0.12)] backdrop-blur-xl sm:p-10 lg:p-14">
        <SectionTitle
          eyebrow="Música que nos acompaña"
          title="Nuestra canción"
          description="Una canción que también se siente un poquito como nosotros ❄️"
        />

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5 text-[#5c3648]">
            <p className="text-lg leading-8">
              Hay canciones que simplemente suenan bonito, y hay otras que
              logran quedarse guardadas en la memoria por lo que nos hacen
              sentir. Esta sección la dejé como un pequeño espacio para una de
              esas canciones especiales.
            </p>
           
          </div>

          <div className="rounded-[1.75rem] border border-white/70 bg-white/75 p-4 shadow-[0_20px_70px_rgba(111,67,88,0.12)]">
            <iframe
              title="Otra Vida de De La Ghetto en Spotify"
              src={spotifyEmbedUrl}
              width="100%"
              height="352"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="overflow-hidden rounded-[1.25rem]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default SpotifySongSection
