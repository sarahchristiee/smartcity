// estilo e imagem
import './Home.css'
import '../../App.css'
import Logo from '../../assets/imagens/logo.svg'

// componentes importados
import Card from '../../components/Card/Card';
import SensoresAtivos from '../../components/SensoresAtivos/SensoresAtivos';
import SensoresTipo from '../../components/SensoresTipo/SensoresTipo';
import SensoresLocal from '../../components/SensoresaLocal/SensoresLocal';

// icones
import { FaMapMarkerAlt, FaHistory, FaPhoneAlt } from "react-icons/fa";
import { MdOutlineSensors, MdEmail} from "react-icons/md";

export default function Home() {
  return (
    <main>
    <section className="home">
      <div className='bemVindo'>
       <h1>Bem-vindo ao <strong>Smart City</strong></h1>
      <figure>
       <img src={Logo} alt="Logo Smart City" className='logo'/>
      </figure> 
      </div>
      
    </section>

    {/* linha que separa as categorias */}
    <section className='divisor'>
      <h2>Guia</h2>
      <hr className='linha' />
    </section>

    {/* cards que explicam as funcionalidades do site, são componentes com props */}
    <article className='guia'>
      
      <Card
        icon={<MdOutlineSensors />}
        title="Sensores"
        text="Monitore sensores de umidade, luminosidade, temperatura e contador de pessoas"
      />

      <Card
        icon={<FaMapMarkerAlt />}
        title="Locais"
        text="Tenha controle de quais salas cada sensor está captando dados"
      />

      <Card
        icon={<FaHistory />}
        title="Histórico"
        text="Acesse o histórico de registro de todos os sensores"
      />

    </article>

    {/* linha que separa as categoras */}
    <section className='divisor'>
      <h2>Dados</h2>
      <hr className='linha' />
    </section>

    {/* balões que mostram gráficos com informações rápidas, cada u é um componente importado */}
    <article className='dados'>
      <SensoresAtivos />
      <SensoresTipo />
      <SensoresLocal />
    </article>

    <article className='contato'>
      <div className="faleConosco">
      <h2>Contato</h2>
      <p>Fale conosco e tire suas dúvidas</p>
      <p><MdEmail /> smart@city.com </p>
      <p><FaPhoneAlt /> (19) 94002-8922 </p>  
      </div>      
      <a>Saiba Mais</a> 
    </article>
    
    </main>
  )
}
