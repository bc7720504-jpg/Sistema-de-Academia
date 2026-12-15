import Cabecalho from '../components/Cabecalho'
import MenuLateral from '../components/MenuLateral'
import CartaoIndicador from '../components/CartaoIndicador'

function Dashboard() {
  return (
    <div>
      <Cabecalho />
      <div className="layout">
        <MenuLateral />
        <main className="conteudo">
          <h2>Dashboard</h2>
          <p>Bem-vindo ao painel administrativo da Agência de Viagens Horizonte Azul!</p>
          <div className="indicadores">
            <CartaoIndicador titulo="Viajantes Ativos" valor="312" />
            <CartaoIndicador titulo="Pacotes Disponíveis" valor="28" />
            <CartaoIndicador titulo="Vendas do Mês" valor="R$ 142.800,00" />
          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard