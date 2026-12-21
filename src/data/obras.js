// Para incluir uma obra: coloque a foto em public/img e adicione uma linha aqui.
// proporcao = largura ÷ altura da foto
export const OBRAS = [
  { foto: 'n2', proporcao: .6, titulo: 'Deck elevado com escada e guarda-corpo', grupo: 'Madeira' },
  { foto: 'd1', proporcao: 1.05, titulo: 'Pergolado e deck ao lado da piscina', grupo: 'Madeira' },
  { foto: 'img1', proporcao: .75, titulo: 'Entrada com pé-direito alto', grupo: 'Fachadas' },
  { foto: 'img10', proporcao: 1.33, titulo: 'Deck elevado e pergolado no gramado', grupo: 'Madeira' },
  { foto: 'n1', proporcao: .6, titulo: 'Pergolado de toras com deck na piscina', grupo: 'Madeira' },
  { foto: 'img12', proporcao: .75, titulo: 'Cozinha com balcão ripado', grupo: 'Interiores' },
  { foto: 'p1', proporcao: 1.33, titulo: 'Casa contemporânea com garagem coberta', grupo: 'Fachadas' },
  { foto: 'img6', proporcao: .75, titulo: 'Pergolado com redes na piscina', grupo: 'Madeira' },
  { foto: 'p2', proporcao: 1.33, titulo: 'Casa de dois andares com varanda', grupo: 'Fachadas' },
  { foto: 'img2', proporcao: .75, titulo: 'Lavabo com parede texturizada', grupo: 'Interiores' },
  { foto: 'd3', proporcao: 1.33, titulo: 'Deck com pergolado e bancos', grupo: 'Madeira' },
  { foto: 'img3', proporcao: .75, titulo: 'Fachada com janela alta', grupo: 'Fachadas' },
  { foto: 'img5', proporcao: .75, titulo: 'Piscina com caminho de madeira', grupo: 'Área externa' },
  { foto: 'd4', proporcao: 1.33, titulo: 'Varanda com telhado aparente', grupo: 'Área externa' },
  { foto: 'c1', proporcao: 1.33, titulo: 'Fachada em cinza e branco', grupo: 'Fachadas' },
  { foto: 'img4', proporcao: .75, titulo: 'Parede de tijolinho na escada', grupo: 'Interiores' },
  { foto: 'img9', proporcao: 1.33, titulo: 'Casa com telhado de telhas claras', grupo: 'Área externa' },
  { foto: 'img11', proporcao: .6, titulo: 'Corredor com tijolo branco', grupo: 'Interiores' },
  { foto: 'd2', proporcao: 1.33, titulo: 'Cerca e pergolado de madeira', grupo: 'Madeira' },
  { foto: 'img13', proporcao: 1.6, titulo: 'Sala de estar com janela em arco', grupo: 'Interiores' },
]

export const GRUPOS = ['Todas', ...new Set(OBRAS.map((obra) => obra.grupo))]
