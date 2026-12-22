import { useEffect } from 'react'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { HeadlinerCard } from './components/Headliners/HeadlinerCard'
import { NaptimesOverContent } from './components/Headliners/NaptimesOver'
import { OmniMedia } from './components/Headliners/OmniCard'
import { ZenoTypeDemo } from './components/Headliners/ZenoTypeDemo'
import { Garden } from './components/Garden'
import { Show } from './components/Show'
import { About } from './components/About'
import { AlbumPlayer } from './components/AlbumPlayer'
import { useAudioPlayer } from './hooks/useAudioPlayer'
import { headliners } from './data/projects'

export default function App() {
  const player = useAudioPlayer()

  // The browser looks for #naptimes-over before this page is drawn, so go there once it is.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <div className="min-h-[100svh] pb-20">
      <Nav />
      <Hero />

      <main>
        <section id="work" className="px-5 sm:px-6 pt-10 pb-14 max-w-6xl mx-auto scroll-mt-20">
          <p className="sd-eyebrow mb-2">On the bench</p>
          <h2 className="sd-title text-[clamp(34px,4.5vw,52px)] mb-3">The work</h2>
          <p className="text-[var(--sd-dim)] max-w-[60ch] mb-8">
            Everything I've shipped, built or broken on the way. {headliners.length} projects, and Stanky smelled every
            one.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {headliners.map((project) => {
              if (project.id === 'naptimes-over') {
                return (
                  <HeadlinerCard key={project.id} project={project}>
                    <NaptimesOverContent onPressPlay={() => player.playTrack(0)} />
                  </HeadlinerCard>
                )
              }
              if (project.id === 'omni') {
                return <HeadlinerCard key={project.id} project={project} media={<OmniMedia />} />
              }
              if (project.id === 'zenotype') {
                return <HeadlinerCard key={project.id} project={project} media={<ZenoTypeDemo />} />
              }
              return <HeadlinerCard key={project.id} project={project} />
            })}
          </div>
        </section>

        <Garden />
        <Show />
        <About />
      </main>

      <footer className="px-5 sm:px-6 py-8 text-center">
        <p className="sd-label">&copy; {new Date().getFullYear()} StankyDanko. Built at night, smelled by Stanky.</p>
      </footer>

      <AlbumPlayer {...player} />
    </div>
  )
}
