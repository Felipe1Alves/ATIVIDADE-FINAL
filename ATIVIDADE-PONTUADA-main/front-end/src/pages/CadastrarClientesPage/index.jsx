import { useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function CadastrarClientePage () {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [CPF, setCPF] = useState('')
  const [endereco, setEndereco] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setMensagem('')
    setErro('')

    try {
      await api.post('/clientes', { nome, email, CPF, endereco })
      setNome('')
      setEmail('')
      setCPF('')
      setEndereco('')
      setMensagem('Cliente cadastrado com sucesso.')
    } catch (error) {
      console.error('Erro ao cadastrar cliente:', error)
      setErro('Não foi possível cadastrar. Verifique se o servidor está em execução e tente novamente.')
    }
  }

  return (
    <section className='cadastro-page'>
      <div className='cadastro-heading'>
        <span className='cadastro-eyebrow'>SENAI · BAHIA</span>
        <h1>Cadastrar cliente</h1>
        <p>Preencha os dados abaixo para adicionar um cliente à lista.</p>
      </div>

      <form className='cadastro-form' onSubmit={handleSubmit}>
        <label htmlFor='nome'>Nome completo</label>
        <input
          autoComplete='name'
          id='nome'
          onChange={event => setNome(event.target.value)}
          placeholder='Ex.: Ana Silva'
          required
          value={nome}
        />

        <label htmlFor='email'>E-mail</label>
        <input
          autoComplete='email'
          id='email'
          onChange={event => setEmail(event.target.value)}
          placeholder='nome@exemplo.com'
          required
          type='email'
          value={email}
        />

        <label htmlFor='CPF'>CPF</label>
        <input
          autoComplete='CPF'
          id='CPF'
          onChange={event => setCPF(event.target.value)}
          placeholder='000.000.000-00'
          required
          type='text'
          value={CPF}
        />

        <label htmlFor='endereco'>Endereco</label>
        <input
          autoComplete='address'
          id='endereco'
          onChange={event => setEndereco(event.target.value)}
          placeholder='Ex.: Rua Exemplo, 123'
          required
          type= 'text'
          value={endereco}
        />
         
       
        <button type='submit'>Cadastrar cliente</button>

        {mensagem && <p aria-live='polite' className='cadastro-feedback sucesso'>{mensagem}</p>}
        {erro && <p aria-live='assertive' className='cadastro-feedback erro'>{erro}</p>}
      </form>
    </section>
  )
}