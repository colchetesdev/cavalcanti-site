import { INSTAGRAM, REGIAO, TELEFONE, linkWhatsApp } from '../data/contato.js'
import Marca from './Marca.jsx'
import './Footer.css'

export default function Footer() {
  return (
    <footer>
      <div className="w">
        <Marca />
        <dl><dt>WhatsApp</dt><dd><a href={linkWhatsApp()} target="_blank" rel="noopener">{TELEFONE}</a></dd></dl>
        <dl><dt>Instagram</dt><dd><a href={INSTAGRAM.url} target="_blank" rel="noopener">{INSTAGRAM.nome}</a></dd></dl>
        <dl><dt>Atendimento</dt><dd className="x">{REGIAO}</dd></dl>
      </div>
    </footer>
  )
}
