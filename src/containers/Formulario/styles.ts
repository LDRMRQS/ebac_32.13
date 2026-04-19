import styled from 'styled-components'

import { BotaoSalvar } from '../../styles'

export const Form = styled.form`
  max-width: 547px;
  width: 100%;
  font-weigth: bold;
  font-size: 14px;
  color: #666666;

  label {
    display: block;
    margin-top: 16px;
    margin-bottom: 6px;
  }

  ${BotaoSalvar} {
    margin-top: 24px;
  }
`
