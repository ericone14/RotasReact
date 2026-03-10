import { useState } from "react"
import "../styles/style.css"

function Contato(){
  const[nome,setNome] = useState("")
  const[email,setEmail] = useState("")
  const[mensagem,setMensagem] = useState("")

  function enviarFormulario(e){
    e.preventDefault()
    alert("Mensagem enviada com sucesso!")
}

  return(
    <div className="container-contato">
      

      <form onSubmit={enviarFormulario} className="form">
        <h1>Contato</h1>
        <input
        type="text"
        placeholder="Nome"
        onChange={(e)=>setNome(e.target.value)}
        required
        />

        <input
        type="email"
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
        required
        />

        <textarea
        placeholder="Mensagem"
        onChange={(e)=>setMensagem(e.target.value)}
        required
        />

        <button type="submit">
        Enviar
        </button>

      </form>

    </div>
  )
}

export default Contato