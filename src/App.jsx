import { useEffect, useState } from 'react'

export default function App() {
  const [cliente, setCliente] = useState('')
  const [valor, setValor] = useState('')
  const [tatuador, setTatuador] = useState('')
  const [data, setData] = useState('')
  const [unidade, setUnidade] = useState('')
  const [sessoes, setSessoes] = useState([])

  const registrarSessao = () => {
    if (!cliente || !valor || !tatuador || !data || !unidade) return alert('Preencha todos os campos.')
    const nova = { cliente, valor: parseFloat(valor), tatuador, data, unidade }
    setSessoes([...sessoes, nova])
    setCliente('')
    setValor('')
    setTatuador('')
    setData('')
    setUnidade('')
  }

  const total = sessoes.reduce((acc, s) => acc + s.valor, 0)

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ fontSize: 24 }}>Painel Morbene Tattoo 💉</h1>

      <input placeholder="Cliente" value={cliente} onChange={e => setCliente(e.target.value)} />
      <input placeholder="Valor" type="number" value={valor} onChange={e => setValor(e.target.value)} />
      <input placeholder="Tatuador" value={tatuador} onChange={e => setTatuador(e.target.value)} />
      <input placeholder="Data" type="date" value={data} onChange={e => setData(e.target.value)} />
      <input placeholder="Unidade" value={unidade} onChange={e => setUnidade(e.target.value)} />
      <button onClick={registrarSessao}>Salvar Sessão</button>

      <h2>Total: R$ {total.toFixed(2)}</h2>
      <ul>
        {sessoes.map((s, i) => (
          <li key={i}>
            {s.data} - {s.cliente} | {s.tatuador} | R$ {s.valor.toFixed(2)} | {s.unidade}
          </li>
        ))}
      </ul>
    </div>
  )
}
