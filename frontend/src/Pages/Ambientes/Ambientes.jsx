import MapaLabs from '../../components/MapaLabs/MapaLabs'
import ListaAmbientes from '../../components/ListaAmbientes/ListaAmbientes';
import './Ambientes.css'
import { RiMap2Fill } from "react-icons/ri";
import { LuList } from "react-icons/lu";
import { useState } from "react";

export default function Ambientes() {

  const [componenteAtual, setComponenteAtual] = useState("A");

  return (
    <div className='ambiente'>
      <h1>Ambientes</h1>
      <div className="butoes">
        <button
          className={componenteAtual === "A" ? "ativo" : ""}
          onClick={() => setComponenteAtual("A")}
        >
          <RiMap2Fill /> Mapa
        </button>

        <button
          className={componenteAtual === "B" ? "ativo" : ""}
          onClick={() => setComponenteAtual("B")}
        >
          <LuList /> Lista
        </button>
      </div>
      
      {componenteAtual === "A" && <MapaLabs />}
      {componenteAtual === "B" && <ListaAmbientes />}
        
    </div>
  )
}
