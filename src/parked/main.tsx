import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import MyceliumNetwork from '../components/MyceliumNetwork'
import { SynthwaveLines } from './SynthwaveLines'
import FooterCanvas from './FooterCanvas'
import { Panel } from './Panel'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Panel title="MYCELIUM NETWORK"><MyceliumNetwork /></Panel>
    <Panel title="SYNTHWAVE LINES"><SynthwaveLines lines={4} opacity={0.3} color="green" /></Panel>
    <Panel title="FOOTER CANVAS"><FooterCanvas /></Panel>
  </StrictMode>,
)
