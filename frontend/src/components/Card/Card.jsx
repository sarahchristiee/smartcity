import './Card.css'
import { MdOutlineSensors } from "react-icons/md";

export default function Card() {
  return (
    <div className="card">
      <h2 className="card-title"> <MdOutlineSensors  /> Sensores</h2>
      <p className="card-text">
        Este é um texto que aparece quando você passa o mouse.
      </p>
    </div>
  )
}
