import { gardenProjects } from '../data/projects'

export function Garden() {
  return (
    <section id="garden" className="px-5 sm:px-6 py-14 max-w-6xl mx-auto scroll-mt-20">
      <p className="sd-eyebrow mb-2">Stanky's garden</p>
      <h2 className="sd-title text-[clamp(34px,4.5vw,52px)] mb-3">Small things growing</h2>
      <p className="text-[var(--sd-dim)] max-w-[60ch] mb-8">
        Side projects, experiments and seeds. Some will sprout. Stanky waters them when I forget.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {gardenProjects.map((project) => {
          const inner = (
            <>
              <h3 className="sd-card-title text-xl" style={{ color: project.color }}>
                {project.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-[var(--sd-dim)] mt-2">{project.description}</p>
              {project.url && (
                <span className="sd-label mt-3 inline-block" style={{ color: project.color }}>
                  Visit ↗
                </span>
              )}
            </>
          )
          return project.url ? (
            <a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="sd-card block min-w-0 p-5 transition-transform duration-150 hover:-translate-y-0.5"
            >
              {inner}
            </a>
          ) : (
            <div key={project.id} className="sd-card min-w-0 p-5">
              {inner}
            </div>
          )
        })}
      </div>
    </section>
  )
}
