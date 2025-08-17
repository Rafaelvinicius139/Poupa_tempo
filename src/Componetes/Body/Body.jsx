import Logo from '../../img/logo2.svg';
import './Body.css';
function Body (){
    return(
        <>

        <div id="conteiner">
           <div id="texto">
            <div id="texto2">
            <h2>Serviços eletrônicos</h2><br />
            <p>Guia pratico serviços eletrônicos</p>
            
          <button><a id='btn' href="https://www.ipva.fazenda.sp.gov.br/IPVANET_Consulta/Consulta.aspx" target="_blank" rel="noopener noreferrer"><p>Debitos</p></a></button> 
            </div>
           

           </div>

           <div id="imagem">
            <img id="imgs" src={Logo} alt="" />
           </div>

        </div>
        </>
    )
}

export default Body;
 

