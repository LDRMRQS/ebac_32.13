import { useSelector } from 'react-redux'

import Contato from '../../components/Contato'
import { MainContainer, Titulo } from '../../styles'

import { RootReducer } from '../../store'

const ListaDeContatos = () => {
  const { itens } = useSelector((state: RootReducer) => state.contatos)
  const { termo } = useSelector((state: RootReducer) => state.filtro)

  const filtraContatos = () => {
    let lista = itens
    if (termo !== undefined && termo.length > 0) {
      const t = termo.toLowerCase()
      lista = lista.filter(
        (c) =>
          c.nomeCompleto.toLowerCase().includes(t) ||
          c.email.toLowerCase().includes(t) ||
          c.telefone.toLowerCase().includes(t)
      )
    }
    return lista
  }

  const exibeResultadoFiltragem = (quantidade: number) => {
    const complemento =
      termo !== undefined && termo.length > 0 ? ` para "${termo}"` : ''
    return `${quantidade} contato(s) encontrado(s)${complemento}`
  }

  const contatos = filtraContatos()
  const mensagem = exibeResultadoFiltragem(contatos.length)

  return (
    <MainContainer>
      <Titulo as="p">{mensagem}</Titulo>
      <ul>
        {contatos.map((c) => (
          <li key={c.id}>
            <Contato
              id={c.id}
              nomeCompleto={c.nomeCompleto}
              email={c.email}
              telefone={c.telefone}
            />
          </li>
        ))}
      </ul>
    </MainContainer>
  )
}

export default ListaDeContatos
