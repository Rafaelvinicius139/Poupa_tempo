
import './Corpo.css'; 
import Card from '../Card/Card';
import Multas from '../../img/Saojose.svg';
import Jacarei from '../../img/jacarei.svg';
import Taubate from '../../img/Taubate.svg';
import Pinda from '../../img/pinda.svg';
import Der from '../../img/der.svg';
import CET from '../../img/CET.svg';
import Prf from '../../img/Prf.svg';
import Detran from '../../img/detran.svg';


function Corpo ({titulo}){

    return(<>
          
          <div id="Corpo">

            <h1>{titulo}</h1>

            <div class="card-Conteiner">
                
                <Card 
                    
                    imagem={Multas}
                    texto={"Multas São Jose dos Campos"}
                    pagina={"https://radar.serpro.gov.br/main.html#/cidadao-interno"}
                />

                  <Card 
                    
                    imagem={Taubate}
                    texto={"Multas Taubaté"}
                    pagina={"https://sistemas.cobrasin.com.br/multas-municipe/home.action?municipio=28"}
                />

                  <Card 
                    
                    imagem={Jacarei}
                    texto={"Multas Jacarei"}
                    pagina={"https://jacarei.consultacidadao.com.br/"}
                />

                  <Card 
                    
                    imagem={Pinda}
                    texto={"Multas Pindamonhangaba"}
                    pagina={"https://www2.admtransito.com.br/consulta/?USUARIO=pinda-consulta"}
                />

                 <Card 
                    
                    imagem={Der}
                    texto={" DER - Departamento de Estradas de Rodagem"}
                    pagina={"https://www.der.sp.gov.br/WebSite/Servicos/ServicosOnline/MultasOnline.aspx"}
                />

                 <Card 
                    
                    imagem={CET}
                    texto={" CET - Companhia de Engenharia de Tráfego"}
                    pagina={"https://www.cetsp.com.br/consultas/multas/informacoes-gerais.aspx"}
                />

                 <Card 
                    
                    imagem={Prf}
                    texto={"Polícia Rodoviária Federal"}
                    pagina={"https://cpag.prf.gov.br/multas"}
                />

                  <Card 
                    
                    imagem={Detran}
                    texto={"Taxas e Multas Detran Licenciamento e IPVA"}
                    pagina={"https://pixveiculos.fazenda.sp.gov.br/auth"}
                />



            </div>
            

            </div>

            
         
    
    
    </>)
}

export default Corpo;

