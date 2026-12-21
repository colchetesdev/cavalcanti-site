import { imagem } from '../data/imagem.js'

export default function Marca() {
  return (
    <a className="marca" href="#inicio">
      <img src={imagem('logo')} alt="" width="346" height="351" />
      <div><b>Cavalcanti</b><span>Serviços Gerais</span></div>
    </a>
  )
}
