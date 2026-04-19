import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import Contato from '../../models/Contato'

type ContatosState = {
  itens: Contato[]
}

const initialState: ContatosState = {
  itens: [
    {
      id: 1,
      nomeCompleto: 'Maria Silva',
      email: 'maria@email.com',
      telefone: '(11) 99999-1111'
    },
    {
      id: 2,
      nomeCompleto: 'João Santos',
      email: 'joao@email.com',
      telefone: '(21) 98888-2222'
    },
    {
      id: 3,
      nomeCompleto: 'Ana Costa',
      email: 'ana@email.com',
      telefone: '(31) 97777-3333'
    }
  ]
}

const contatosSlice = createSlice({
  name: 'contatos',
  initialState,
  reducers: {
    remover: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter((c) => c.id !== action.payload)
    },
    editar: (state, action: PayloadAction<Contato>) => {
      const index = state.itens.findIndex((c) => c.id === action.payload.id)

      if (index >= 0) {
        state.itens[index] = action.payload
      }
    },
    cadastrar: (state, action: PayloadAction<Omit<Contato, 'id'>>) => {
      const jaExiste = state.itens.find(
        (c) => c.email.toLowerCase() === action.payload.email.toLowerCase()
      )

      if (jaExiste) {
        alert('Já existe um contato com esse e-mail')
      } else {
        const ultimo = state.itens[state.itens.length - 1]

        const novo: Contato = {
          ...action.payload,
          id: ultimo ? ultimo.id + 1 : 1
        }
        state.itens.push(novo)
      }
    }
  }
})

export const { remover, editar, cadastrar } = contatosSlice.actions

export default contatosSlice.reducer
