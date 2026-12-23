import { useEffect, useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function ProdutosPage() {
  const [produtos, setProdutos] = useState([])

  useEffect(() => {
    async function fetchProdutos() {
      try {
        const response = await api.get('/produtos')
        setProdutos(response.data)
      } catch (error) {
        console.error('Erro ao buscar produtos:', error)
      }
    }

    fetchProdutos()
  }, [])

  return (
    <div className='usuarios-page'>
      <div className='usuarios-heading'>
        <div>
          <span className='usuarios-eyebrow'>SENAI · BAHIA</span>
          <h1>Produtos</h1>
          <p>Consulte os produtos cadastrados no sistema.</p>
        </div>
        <span className='usuarios-count'>{produtos.length} {produtos.length === 1 ? 'produto' : 'produtos'}</span>
      </div>
      <ul className='usuarios-list'>
          {produtos.map(produto => (
            <li className='usuario-card produto-card' key={produto.id}>
              <span className='usuario-avatar' aria-hidden='true'>
                {produto.nome?.charAt(0).toUpperCase()}
              </span>
              <div className='usuario-info produto-info'>
                <strong>{produto.nome}</strong>
              </div>
              <div className='produto-details'>
                <div className='produto-field'>
                  <span className='produto-label'>Qtd.</span>
                  <span className='produto-value'>{produto.quantidade}</span>
                </div>
                <div className='produto-field'>
                  <span className='produto-label'>Valor</span>
                  <span className='produto-value'>{produto.preco_unitario}</span>
                </div>
                <div className='produto-field'>
                  <span className='produto-label'>Lote</span>
                  <span className='produto-value'>{produto.lote}</span>
                </div>
              </div>
            </li>
          ))}
      </ul>
    </div>
  )
}
          