import { useState } from "react"

export function App() {
  const [numero1, setNumero1] = useState(0)
  const [numero2, setNumero2] = useState(0)
  const [soma, setValor] = useState(0)

  function somar() {
    setValor(numero1 + numero2)
  }
  return (
    <div>
      <input type="number" id="n1" onChange={(e) => setNumero1(e.target.valueAsNumber)} />
      <input type="number" id="n2" onChange={(e) => setNumero2(e.target.valueAsNumber)} />
      <button onClick={somar}> Calcular</button>
      <p>Resultado = {soma}</p>
    </div>
  )
}