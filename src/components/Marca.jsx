export default function Marca() {
  return (
    <a className="marca" href="#inicio">
      <img src={`${import.meta.env.BASE_URL}img/logo.svg`} alt="" width="200" height="200" />
      <div><b>Cavalcanti</b><span>Serviços Gerais</span></div>
    </a>
  )
}
