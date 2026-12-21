import { imagem } from '../data/imagem.js'
import './Madeira.css'

// x e y: posição da etiqueta sobre a foto
const TRABALHOS = [
  {
    foto: 'n1', foco: '50% 38%', titulo: 'Na montagem',
    alt: 'Pergolado de toras de madeira sobre um deck novo, ao lado de uma piscina',
    texto: 'Pergolado com deck ao lado da piscina, com a estrutura toda à mostra.',
    etiquetas: [
      { x: '24%', y: '26%', texto: 'Vigas de tora' },
      { x: '42%', y: '71%', texto: 'Pilares roliços' },
      { x: '8%', y: '55%', texto: 'Deck acima do gramado' },
    ],
  },
  {
    foto: 'n2', foco: '50% 62%', titulo: 'Com acabamento',
    alt: 'Deck elevado de madeira com escada, corrimão e guarda-corpo rústico',
    texto: 'Deck elevado com escada, corrimão e guarda-corpo em madeira escura.',
    etiquetas: [
      { x: '46%', y: '33%', texto: 'Piso de tábuas' },
      { x: '7%', y: '45%', texto: 'Guarda-corpo rústico' },
      { x: '33%', y: '74%', texto: 'Escada com corrimão' },
    ],
  },
]

export default function Madeira() {
  return (
    <section className="perto sec" id="madeira">
      <div className="w">
        <div className="cab">
          <h2>Madeira vista de perto</h2>
          <p>Dois trabalhos em madeira: um ainda na montagem e outro já com o acabamento.</p>
        </div>
        <div className="par">
          {TRABALHOS.map((t) => (
            <figure key={t.foto}>
              <div className="q">
                <img loading="lazy" src={imagem(t.foto)} alt={t.alt} style={{ objectPosition: t.foco }} />
                {t.etiquetas.map((e) => <span key={e.texto} style={{ '--x': e.x, '--y': e.y }}>{e.texto}</span>)}
              </div>
              <figcaption><h3>{t.titulo}</h3><p>{t.texto}</p></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
