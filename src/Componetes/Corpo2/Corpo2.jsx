

import "../Corpo/Corpo.css";
import Card from "../Card/Card";
import Senatran from '../../img/senatra.svg';
import Ecnh from '../../img/Ecnh.svg';
import Exame from'../../img/exame.svg'
import Especializados from'../../img/especializados.svg'

function Corpo2 ({titulo}){

    return(<>
          
          <div id="Corpo">

            <h1>{titulo}</h1>

            <div class="card-Conteiner">
                
                <Card 
                    
                    imagem={Senatran}
                    texto={"senatran - Sistema de Notificação Eletrônica"}
                    pagina={"https://portalservicos.senatran.serpro.gov.br/#/home"}
                />

                <Card 
                    
                    imagem={Ecnh}
                    texto={"Ecnh Consulta de Medico e piscologo"}
                    pagina={"https://www.e-cnhsp.sp.gov.br/"}
                />

                <Card 
                    
                    imagem={Exame}
                    texto={"Eagendamento de Exame Teórico"}
                    pagina={"https://www.detran.sp.gov.br/detransp/pb/servico/habilitacao/agendar_exame_teorico?id=carta_de_servico_agendar_exame_teorico"}
                />

                 <Card 
                    
                    imagem={Especializados}
                    texto={"Agendamento curso especializados -detran sp"}
                    pagina={"https://www.detran.sp.gov.br/detransp/pb/servico/educacao/_agendar_cancelar_exame_teorico_curso_especializado?id=carta_de_servico_agendar_cancelar_exame_teorico_curso_especializado"}
                />

              




            </div>
            

            </div>

            
         
    
    
    </>)
}

export default Corpo2;