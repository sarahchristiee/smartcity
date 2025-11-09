import Mapa from '../../assets/imagens/mapa.svg';
import "./MapaLabs.css";

export default function MapaLabs() {
  return (
    <div className="mapaWrapper">
      <div className="mapaContainer">
        <img src={Mapa} alt="Mapa dos Laboratórios" />
        <p className="a03">Lab INF A03</p>
        <p className="a01">Lab INF A01</p>
        <p className="a04">Lab INF A04</p>
        <p className="a02">Lab INF A02</p>
      </div>
    </div>
  );
}
