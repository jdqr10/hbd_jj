import { useEffect, useState } from 'react'

const secretKey = '1701'

const particles = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  size: `${12 + (index % 5) * 7}px`,
  left: `${5 + index * 5.2}%`,
  top: `${8 + (index % 6) * 14}%`,
  delay: `${index * 0.45}s`,
  duration: `${4.8 + (index % 4) * 1.3}s`,
}))

function PasswordGate({ onUnlock, isExiting }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const normalizePassword = (value) => value.replace(/\D/g, '').slice(0, 4)

  useEffect(() => {
    if (!error) {
      return undefined
    }

    const timeoutId = window.setTimeout(() => setError(''), 2600)
    return () => window.clearTimeout(timeoutId)
  }, [error])

  const handleSubmit = (event) => {
    event.preventDefault()

    const normalizedPassword = normalizePassword(password)

    if (normalizedPassword === secretKey) {
      setError('')
      setPassword(normalizedPassword)
      onUnlock()
      return
    }

    setError('Esa no es nuestra clave… intenta otra vez amor ❄️')
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex min-h-screen items-center justify-center overflow-hidden bg-[linear-gradient(135deg,_rgba(249,168,212,0.55),_rgba(255,241,242,0.95)_36%,_rgba(196,181,253,0.5)_70%,_rgba(253,186,116,0.42)_100%)] px-6 py-10 transition-all duration-1000 ${
        isExiting ? 'scale-[1.04] opacity-0 blur-3xl' : 'scale-100 opacity-100 blur-0'
      }`}
    >
      <div className="pointer-events-none absolute inset-0">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="absolute rounded-full bg-white/55 shadow-[0_0_20px_rgba(255,255,255,0.9)] animate-[float_7s_ease-in-out_infinite]"
            style={{
              width: particle.size,
              height: particle.size,
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      <div className="relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/60 bg-white/45 p-8 shadow-[0_30px_120px_rgba(118,52,87,0.18)] backdrop-blur-2xl sm:p-12">
        <div className="absolute -left-16 top-0 h-40 w-40 rounded-full bg-[#f9a8d4]/40 blur-3xl" />
        <div className="absolute -right-14 bottom-0 h-40 w-40 rounded-full bg-[#c4b5fd]/40 blur-3xl" />

        <div className="relative text-center animate-[fadeUp_1s_ease_forwards]">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.5em] text-[#b8688f]">
            Nuestro rincón secreto ❄️
          </p>
          <h1 className="font-['Playfair_Display'] text-4xl leading-tight text-[#3f1d2e] sm:text-5xl">
            Tengo algo especial para ti ❄️
          </h1>
          <p className="mt-4 text-base leading-8 text-[#6b4a5a] sm:text-lg">
            Antes de entrar a nuestro pequeño universo, escribe nuestra clave
            secreta
          </p>
        </div>

        <form
          className="relative mt-10 space-y-4"
          onSubmit={handleSubmit}
        >
          <label className="block text-left text-sm font-medium text-[#815364]">
            Clave secreta
            <input
              type="password"
              inputMode="numeric"
              value={password}
              onChange={(event) =>
                setPassword(normalizePassword(event.target.value))
              }
              maxLength={4}
              autoComplete="off"
              placeholder="Escribe la clave"
              className="mt-2 w-full rounded-full border border-white/70 bg-white/80 px-5 py-4 text-base text-[#3f1d2e] outline-none transition duration-300 placeholder:text-[#b58597] focus:border-[#ec4899] focus:bg-white focus:shadow-[0_0_0_6px_rgba(236,72,153,0.12)]"
              aria-describedby={error ? 'password-error' : undefined}
            />
          </label>

          <button
            type="submit"
            className="group inline-flex w-full items-center justify-center rounded-full bg-[linear-gradient(135deg,_#ec4899,_#f472b6,_#c4b5fd)] px-6 py-4 text-base font-semibold text-white shadow-[0_16px_50px_rgba(236,72,153,0.28)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_60px_rgba(236,72,153,0.34)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ec4899]"
          >
            Abrir nuestra historia
          </button>

          <p
            id="password-error"
            className={`min-h-6 text-center text-sm text-[#b44474] transition duration-300 ${
              error ? 'opacity-100' : 'opacity-0'
            }`}
            aria-live="polite"
          >
            {error || ' '}
          </p>
        </form>
      </div>
    </div>
  )
}

export default PasswordGate
