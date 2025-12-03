import "./Card.css";

export default function Card({ icon, title, text }) {
  return (
    <div className="card">
      <div className="cardTitulo">
        {icon && <span className="cardIcon">{icon}</span>}
        <span>{title}</span>
      </div>

      <div className="cardConteudo">
        {text}
      </div>
    </div>
  );
}
