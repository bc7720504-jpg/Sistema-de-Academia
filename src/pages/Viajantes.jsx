import Cabecalho from '../components/Cabecalho'
import MenuLateral from '../components/MenuLateral'
import Botao from '../components/Botao'

function Viajantes() {
  const viajantes = [
    { id: 1, nome: 'Mariana Costa', documento: '123.456.789-00', telefone: '(24) 99876-5432', destino: 'Porto de Galinhas - PE' },
    { id: 2, nome: 'Roberto Alves', documento: '987.654.321-11', telefone: '(24) 99123-4567', destino: 'Gramado & Canela - RS' },
    { id: 3, nome: 'Fernanda Lima', documento: '456.789.123-22', telefone: '(24) 98844-1122', destino: 'Búzios - RJ' }
  ]

  return (
    <div>
      <Cabecalho />
      <div className="layout">
        <MenuLateral />
        <main className="conteudo">
          <div className="cabecalho-pagina">
            <h2>Viajantes Cadastrados</h2>
            <Botao>Novo Viajante</Botao>
          </div>
          <table className="tabela-dados">
            <thead>
              <tr>
                <th>Nome Completo</th>
                <th>CPF / Passaporte</th>
                <th>WhatsApp</th>
                <th>Próximo Embarque</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {viajantes.map((viajante) => (
                <tr key={viajante.id}>
                  <td>{viajante.nome}</td>
                  <td>{viajante.documento}</td>
                  <td>{viajante.telefone}</td>
                  <td>{viajante.destino}</td>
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

export default Viajantes