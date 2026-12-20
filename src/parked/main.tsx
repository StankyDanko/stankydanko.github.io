import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import MyceliumNetwork from '../components/MyceliumNetwork'
import { SynthwaveLines } from './SynthwaveLines'
import FooterCanvas from './FooterCanvas'

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="relative h-[80svh] overflow-hidden border-b border-white/10">
      {children}
      <p className="absolute left-4 top-4 z-10 text-[11px] tracking-[3px] text-brand-green">{title}</p>
    </section>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Panel title="MYCELIUM NETWORK"><MyceliumNetwork /></Panel>
    <Panel title="SYNTHWAVE LINES"><SynthwaveLines lines={4} opacity={0.3} color="green" /></Panel>
    <Panel title="FOOTER CANVAS"><FooterCanvas /></Panel>
  </StrictMode>,
)
