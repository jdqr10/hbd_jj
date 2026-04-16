import { useEffect, useState } from 'react'
import PasswordGate from './components/PasswordGate'
import HeroSection from './components/HeroSection'
import RelationshipCounter from './components/RelationshipCounter'
import StorySection from './components/StorySection'
import PhotoGallery from './components/PhotoGallery'
import ReasonsSection from './components/ReasonsSection'
import LoveLetterSection from './components/LoveLetterSection'
import SpotifySongSection from './components/SpotifySongSection'
import FavoriteMomentsSection from './components/FavoriteMomentsSection'
import FinalSection from './components/FinalSection'
import Footer from './components/Footer'
import {
  favoriteMoments,
  galleryPhotos,
  highlightedPhoto,
  letterBody,
  reasons,
  storyMoments,
} from './data/siteContent'

const backgroundSnowflakes = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: `${2 + index * 4.4}%`,
  top: `${(index * 11) % 100}%`,
  size: `${1.35 + (index % 4) * 0.38}rem`,
  opacity: 0.2 + (index % 4) * 0.06,
  duration: `${12 + (index % 5) * 2.5}s`,
  delay: `${(index % 6) * 0.95}s`,
}))

function App() {
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [isGateVisible, setIsGateVisible] = useState(true)

  useEffect(() => {
    if (!isUnlocked) {
      return undefined
    }

    const timeoutId = window.setTimeout(() => {
      setIsGateVisible(false)
    }, 700)

    return () => window.clearTimeout(timeoutId)
  }, [isUnlocked])

  const handleUnlock = () => {
    setIsUnlocked(true)
  }

  return (
    <div className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.92),_rgba(255,241,242,0.96)_32%,_rgba(255,247,237,0.98)_62%,_#fff_100%)] text-[#3F1D2E]">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute left-[-8rem] top-[-3rem] h-72 w-72 rounded-full bg-[#f9a8d4]/35 blur-3xl" />
        <div className="absolute right-[-6rem] top-32 h-80 w-80 rounded-full bg-[#c4b5fd]/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#fdba74]/25 blur-3xl" />
        <div className="absolute inset-0">
          {backgroundSnowflakes.map((flake) => (
            <span
              key={flake.id}
              aria-hidden="true"
              className="absolute select-none text-[#bfe7ff] [filter:drop-shadow(0_0_10px_rgba(255,255,255,0.8))] animate-[snowDrift_linear_infinite]"
              style={{
                left: flake.left,
                top: flake.top,
                fontSize: flake.size,
                opacity: flake.opacity,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
              }}
            >
              ❄️
            </span>
          ))}
        </div>
      </div>

      <main
        className={`relative z-10 transition-all duration-[1400ms] ${
          isUnlocked
            ? 'opacity-100 blur-0'
            : 'pointer-events-none opacity-0 blur-2xl'
        }`}
      >
        <HeroSection photo={highlightedPhoto} />
        <RelationshipCounter />
        <StorySection items={storyMoments} />
        <PhotoGallery photos={galleryPhotos} />
        <ReasonsSection reasons={reasons} />
        <LoveLetterSection letterBody={letterBody} />
        <SpotifySongSection />
        <FavoriteMomentsSection moments={favoriteMoments} />
        <FinalSection />
        <Footer />
      </main>

      {isGateVisible && (
        <PasswordGate
          isExiting={isUnlocked}
          onUnlock={handleUnlock}
        />
      )}
    </div>
  )
}

export default App
