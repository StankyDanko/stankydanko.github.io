import { motion, useReducedMotion } from 'framer-motion'

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <header
      className="relative pt-20 sm:pt-24"
      style={{ background: 'radial-gradient(1100px 620px at 72% 20%, var(--sd-night-glow), transparent 70%)' }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 grid md:grid-cols-[1.1fr_0.9fr] gap-6 md:gap-8 items-end">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 pb-24 md:pb-28 order-2 md:order-1"
        >
          <h1 className="sd-title text-[clamp(52px,8vw,96px)] mb-6">
            Danko's
            <br />
            workshop
          </h1>
          <p className="text-[clamp(17px,1.6vw,20px)] leading-relaxed max-w-[34ch] mb-7">
            I build things, mostly at night. Stanky leans at the monitor and tells me how they smell. Ever since he
            showed up, they work.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#work" className="sd-btn sd-btn-primary">
              See the work
            </a>
            <a href="#show" className="sd-btn sd-btn-ghost">
              Meet Stanky
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="min-w-0 order-1 md:order-2 max-w-[440px] md:max-w-none mx-auto w-full"
        >
          <img
            src="/images/show/pair.webp"
            alt="Stanky, a loud pot plant in headphones, singing beside Danko, who sips coffee with his eyes closed"
            width={892}
            height={747}
            className="w-full h-auto block"
          />
        </motion.div>
      </div>

      <div className="sd-clouds relative z-[2] -mt-14" aria-hidden="true" />
    </header>
  )
}
