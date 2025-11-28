import MapaLabs from '../../components/MapaLabs/MapaLabs'
import './Ambientes.css'
import { RiMap2Fill } from "react-icons/ri";
import { LuList } from "react-icons/lu";

export default function Ambientes() {
  return (
    <div className='ambiente'>
      <h1>Ambientes</h1>
      <div className="butoes">
       <button><RiMap2Fill /> Mapa</button> 
       <button><LuList />Lista</button>
      </div>
      
        <MapaLabs />
    </div>
  )
}
