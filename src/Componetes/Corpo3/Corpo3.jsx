import "../Corpo/Corpo.css";
import Card from "../Card/Card";
import Cid from '../../img/cid.svg';
import Menor from '../../img/Menor.svg';
import Nome from'../../img/Nome.svg'
import Doador from'../../img/doador.svg'

function Corpo3 ({titulo}){

    return(<>
          
          <div id="Corpo">

            <h1>{titulo}</h1>

            <div class="card-Conteiner">
                
                <Card 
                    
                    imagem={Cid}
                    texto={"Cid "}
                    pagina={"https://dipol.policiacivil.sp.gov.br/sis_iirgd/docs/cid_iirgd_v6_cin.pdf"}
                />

                <Card 
                    
                    imagem={Menor}
                    texto={"Autorização para menor de 16 anos"}
                    pagina={"https://dipol.policiacivil.sp.gov.br/sis_iirgd/docs/autorizacao_menor.pdf"}
                />

                <Card 
                    
                    imagem={Nome}
                    texto={"Autorização para alteração de nome"}
                    pagina={"https://dipol.policiacivil.sp.gov.br/sis_iirgd/docs/nome_social_req_v6.pdf"}
                />

                 <Card 
                    
                    imagem={Doador}
                    texto={"Doador de órgãos e tecidos"}
                    pagina={"https://dipol.policiacivil.sp.gov.br/sis_iirgd/docs/formulario_doador_orgaos.pdf"}
                />

              




            </div>
            

            </div>

            
         
    
    
    </>)
}

export default Corpo3;