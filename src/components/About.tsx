const links = [
  { label: 'GitHub', url: 'https://github.com/StankyDanko' },
  { label: 'YouTube', url: 'https://youtube.com/@StankyDanko' },
  { label: 'X', url: 'https://x.com/stankydanko' },
  { label: 'cloudfunder.org', url: 'https://cloudfunder.org' },
]

export function About() {
  return (
    <section id="about" className="px-5 sm:px-6 py-14 max-w-6xl mx-auto scroll-mt-20">
      <div className="sd-card p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-start">
        <img
          src="/images/show/danko-avatar.webp"
          alt="Danko"
          width={160}
          height={160}
          loading="lazy"
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover flex-shrink-0 border-[3px] border-[var(--sd-plum)]"
        />
        <div className="min-w-0">
          <p className="sd-eyebrow mb-2">About the builder</p>
          <p className="text-[17px] leading-relaxed max-w-[62ch]">
            I build tools because the ones I needed didn't exist. Video engines that find stories buried in thousands
            of hours of footage. Chat platforms that keep your conversations private. Dashboards that fuse the world
            into one screen. A documentary where the viewer talks back. The technology is the art. The art is the
            technology.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-1 mt-4">
            {links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[var(--sd-leaf)] font-semibold hover:underline underline-offset-4"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
