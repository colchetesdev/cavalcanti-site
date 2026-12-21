const TRACOS = {
  zap: 'M3 21l1.6-4.8A9 9 0 1 1 8 19.6L3 21zM8.6 8.4c-.4 3 3.8 7.3 7 7l.8-1.9-2.3-1.2-1 1c-1.2-.5-2-1.4-2.5-2.5l1-1-1.1-2.2-1.9.8z',
  anterior: 'M15 5l-7 7 7 7',
  proxima: 'M9 5l7 7-7 7',
}

export default function Icone({ nome }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={TRACOS[nome]} />
    </svg>
  )
}
