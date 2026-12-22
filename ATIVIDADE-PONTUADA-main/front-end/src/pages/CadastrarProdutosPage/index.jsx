import { useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function CadastrarProdutosPage() {
  const [nome, setNome] = useState('')
  const [quantidade, setQuantidade] = useState('')
  const [preco_unitario, setPrecoUnitario] = useState('')
  const [lote, setLote] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setMensagem('')
    setErro('')

    try {
      await api.post('/produtos', { nome, quantidade, preco_unitario, lote })
      setNome('')
      setQuantidade('')
      setPrecoUnitario('')
      setLote('')
      setMensagem('Produto cadastrado com sucesso.')
    } catch (error) {
      console.error('Erro ao cadastrar produto:', error)
      setErro('Não foi possível cadastrar. Verifique se o servidor está em execução e tente novamente.')
    }
  }

  return (
    <section className='cadastro-page'>
      <div className='cadastro-heading'>
        <span className='cadastro-eyebrow'>SENAI · BAHIA</span>
        <h1>Cadastrar produto</h1>
        <p>Preencha os dados abaixo para adicionar um produto à lista.</p>
      </div>

      <form className='cadastro-form' onSubmit={handleSubmit}>
        <label htmlFor='nome'>Nome </label>
        <input
          autoComplete='name'
          id='nome'
          onChange={event => setNome(event.target.value)}
          placeholder='Ex.: Farinha'
          required
          value={nome}
        />

        <label htmlFor='quantidade'>Quantidade</label>
        <input
          autoComplete=''
          id='quantidade'
          onChange={event => setQuantidade(event.target.value)}
          placeholder='Ex.: 10'
          required
          type='number'
          value={quantidade}
        />

        <label htmlFor='preco_unitario'>Preço Unitário</label>
        <input
          autoComplete='price'
          id='preco_unitario'
          onChange={event => setPrecoUnitario(event.target.value)}
          placeholder='Ex.: 5.99'
          required
          type='number'
          value={preco_unitario}
        />

        <label htmlFor='lote'>Lote</label>
        <input
          autoComplete='off'
          id='lote'
          onChange={event => setLote(event.target.value)}
          placeholder='Ex.: LOTE-001'
          required
          value={lote}
        />

        <button type='submit'>Cadastrar produto</button>

        {mensagem && <p aria-live='polite' className='cadastro-feedback sucesso'>{mensagem}</p>}
        {erro && <p aria-live='assertive' className='cadastro-feedback erro'>{erro}</p>}
      </form>
    </section>
  )
}