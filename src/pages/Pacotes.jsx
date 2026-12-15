import Cabecalho from '../components/Cabecalho'
import MenuLateral from '../components/MenuLateral'
import Botao from '../components/Botao'

function Pacotes() {
  const pacotes = [
    { 
      id: 1, 
      codigo: 'PCT-101', 
      destino: 'Porto de Galinhas - PE (5 dias)', 
      transporte: 'Aéreo + Transfer', 
      valor: 'R$ 2.490,00', 
      status: 'Vagas Abertas' 
    },
    { 
      id: 2, 
      codigo: 'PCT-204', 
      destino: 'Gramado & Canela - RS (4 dias)', 
      transporte: 'Aéreo + Hotel', 
      valor: 'R$ 1.980,00', 
      status: 'Últimas Vagas' 
    },
    { 
      id: 3, 
      codigo: 'PCT-309', 
      destino: 'Búzios & Arraial do Cabo - RJ (Fim de Semana)', 
      transporte: 'Executivo Rodoviário', 
      valor: 'R$ 690,00', 
      status: 'Esgotado' 
    }
  ]

  return (
    <div>
      <Cabecalho />
      <div className="layout">
        <MenuLateral />
        <main className="conteudo">
          <div className="cabecalho-pagina">
            <h2>Pacotes Turísticos</h2>
            <Botao>Novo pacote</Botao>
          </div>
          <table className="tabela-dados">
            <thead>
              <tr>
                <th>Código</th>
                <th>Destino / Roteiro</th>
                <th>Modalidade</th>
                <th>Valor por Pessoa</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {pacotes.map((pacote) => (
                <tr key={pacote.id}>
                  <td>{pacote.codigo}</td>
                  <td>{pacote.destino}</td>
                  <td>{pacote.transporte}</td>
                  <td>{pacote.valor}</td>
                  <td>{pacote.status}</td>
                  <td>
                    <Botao variante="editar">Editar</Botao>
                    <Botao variante="excluir">Excluir</Botao>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </main>
      </div>
    </div>
  )
}

export default Pacotes