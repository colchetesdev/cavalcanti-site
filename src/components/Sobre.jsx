import { imagem } from '../data/imagem.js'
import './Sobre.css'

export default function Sobre() {
  return (
    <section className="sobre sec" id="sobre">
      <div className="w">
        <div className="roda">
          <img loading="lazy" src={imagem('img5')} alt="Área de piscina com gramado e caminho de madeira" />
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="48" fill="none" stroke="#013a7e" strokeWidth="3.4" pathLength="100" strokeDasharray="66 34" transform="rotate(95 50 50)" />
          </svg>
        </div>
        <div>
          <h2>Praticidade, capricho e confiança em cada serviço</h2>
          <p>A Cavalcanti é especializada em serviços gerais, reformas residenciais e projetos de construção, com atendimento em Boituva e região.</p>
          <p>Trabalhamos com materiais de alta qualidade e atenção aos detalhes, para entregar ambientes únicos e acolhedores. A satisfação de quem nos chama vem em primeiro lugar.</p>
        </div>
      </div>
    </section>
  )
}
