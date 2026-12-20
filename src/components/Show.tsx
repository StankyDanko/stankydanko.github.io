import { useRef } from 'react'
import MyceliumNetwork from './MyceliumNetwork'

const links = [
  { label: 'Watch on YouTube', url: 'https://youtube.com/@StankyDanko', primary: true },
  { label: 'cloudfunder.org', url: 'https://cloudfunder.org' },
  { label: 'X @stankydanko', url: 'https://x.com/stankydanko' },
]

export function Show() {
  const artRef = useRef<HTMLImageElement>(null)

  return (
    <section id="show" className="relative scroll-mt-20">
      <div className="sd-clouds" aria-hidden="true" />
      <div
        className="relative overflow-hidden"
        style={{ background: 'radial-gradient(900px 500px at 30% 40%, var(--sd-night-glow), transparent 70%)' }}
      >
        {/* Stanky's roots again, growing out from behind the two of them at the desk */}
        <MyceliumNetwork anchorRef={artRef} opacity={0.9} />
        <div className="relative z-[1] max-w-6xl mx-auto px-5 sm:px-6 py-14 grid md:grid-cols-[0.8fr_1.2fr] gap-8 md:gap-12 items-center">
          <img
            ref={artRef}
            src="/images/show/at-the-desk.webp"
            alt="Stanky in his pot by the glowing monitor, phone in hand, and Danko beside him in a purple hoodie with a mug of coffee"
            width={832}
            height={1248}
            loading="lazy"
            className="sd-card w-full max-w-[380px] mx-auto h-auto block"
          />
          <div className="min-w-0">
            <p className="sd-eyebrow mb-2">The StankyDanko Show</p>
            <h2 className="sd-title text-[clamp(34px,4.5vw,52px)] mb-5">Meet Stanky</h2>
            <div className="space-y-4 text-[17px] leading-relaxed max-w-[52ch]">
              <p>
                Stanky is a pot plant, and a loud one. He sits by my monitor in headphones, smells every build before
                I run it, and is usually right.
              </p>
              <p>
                We've been voted out of every building we've ever lived in. So this season we're building our own: a
                real server, a real room, on camera.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 mt-7">
              {links.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`sd-btn ${l.primary ? 'sd-btn-primary' : 'sd-btn-ghost'}`}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
