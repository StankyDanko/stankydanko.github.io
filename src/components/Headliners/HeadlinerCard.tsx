import { motion, useReducedMotion } from 'framer-motion'
import type { HeadlinerProject } from '../../data/projects'

interface Props {
  project: HeadlinerProject
  /** Replaces the picture slot (a live demo, a video) */
  media?: React.ReactNode
  /** Extra content under the description (a track list) */
  children?: React.ReactNode
}

export function HeadlinerCard({ project, media, children }: Props) {
  const reduce = useReducedMotion()

  return (
    <motion.article
      id={project.id}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sd-card min-w-0 flex flex-col scroll-mt-24"
    >
      {/* Picture */}
      <div className="border-b-[3px] border-[var(--sd-plum)] bg-black">
        {media ??
          (project.media?.type === 'video' ? (
            <video
              src={project.media.src}
              controls
              preload="none"
              className="w-full aspect-video block"
              aria-label={project.media.alt}
            />
          ) : project.media ? (
            <img
              src={project.media.src}
              alt={project.media.alt}
              loading="lazy"
              className="w-full aspect-video object-cover block"
            />
          ) : null)}
      </div>

      <div className="flex flex-col gap-3 p-4 sm:p-5 flex-1 min-w-0">
        <div className="min-w-0">
          <p className="sd-label mb-1.5">{project.subtitle}</p>
          <h3 className="sd-card-title text-2xl" style={{ color: project.color }}>
            {project.title}
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[11px] tracking-wider px-2 py-0.5 rounded-full border"
              style={{ color: project.color, borderColor: `${project.color}55`, backgroundColor: `${project.color}14` }}
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="text-[15px] leading-relaxed text-[var(--sd-dim)]">{project.description}</p>

        {children}

        {/* Bottom: links, then Stanky's line, pinned to the card's foot so a row lines up */}
        <div className="mt-auto flex flex-col gap-3 pt-1">
          {project.links && project.links.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {project.links.map((link) => {
                const external = link.url.startsWith('http')
                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className={`inline-flex items-center min-h-[44px] px-4 rounded-full text-sm font-bold transition-[filter,background-color] duration-150 ${
                      link.primary ? 'hover:brightness-110' : 'border-2 hover:bg-white/5'
                    }`}
                    style={
                      link.primary
                        ? { backgroundColor: project.color, color: 'var(--sd-night)' }
                        : { color: project.color, borderColor: `${project.color}66` }
                    }
                  >
                    {link.label}
                  </a>
                )
              })}
            </div>
          )}

          {project.stanky && (
            <p className="sd-bubble">
              <b>Stanky:</b> {project.stanky}
            </p>
          )}
        </div>
      </div>
    </motion.article>
  )
}
