import './Home.css'
import '../../App.css'
import Logo from '../../assets/imagens/logo.svg'

import { MdOutlineSensors, MdEmail, MdPhone} from "react-icons/md";

export default function Home() {
  return (
    <>
    <section className="home">
      <h1>Bem-vindo ao <strong>Smart City</strong></h1>
      <figure>
       <img src={Logo} alt="Logo Smart City" />
      </figure>
      
    </section>

    <section className='divisor'>
      <h2>Guia</h2>
      <hr className='linha' />
    </section>

    <article className='guia'>
      
      <section className='guiaBalao'>
        <h2>Sensores</h2>
        <p>Monitore sensores de umidade, luminosidade, temperatura e contador de pessoas</p>
      </section>

      <section className='guiaBalao'>
        <h2>Ambientes</h2>
        <p>Tenha controle de quais salas cada sensor está captando dados</p>
      </section>

      <section className='guiaBalao'>
        <h2>Histórico</h2>
        <p>Acesse o histórico de registro de todos os sensores</p>
      </section>
    </article>

    <section className='divisor'>
      <h2>Dados</h2>
      <hr className='linha' />
    </section>

    <article className='dados'>
      
      <section className='dadosBalao'>
        <div className='tituloBalaoDados'>
          <h2>Total Sensores</h2> <MdOutlineSensors className='iconeMenu' />
        </div>        
        <p>500</p>
      </section>

      <section className='dadosBalao'>
        <div className='tituloBalaoDados'>
          <h2>Sensores Ativos</h2> <MdOutlineSensors className='iconeMenu' />
        </div>
        <p>300</p>
      </section>

      <section className='dadosBalao'>
        <div className='tituloBalaoDados'>
          <h2>Total Locais</h2> <MdOutlineSensors className='iconeMenu' />
        </div>
        <p>4</p>
      </section>
    </article>

    <article className='contato'>
      <h2>Contato</h2>
      <p>Fale Conosco e Tire Suas Dúvidas</p>
      <p><MdEmail />Email: smartcity@contato.com</p>
      <p><MdPhone />Telefone: (19)94002-8922</p>
      <a href="">Entre em Contato</a>
    </article>
    
    </>
  )
}
