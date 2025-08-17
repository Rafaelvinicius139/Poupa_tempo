import './Card.css';


function Card({  imagem, texto, pagina }) {
    return (
        <div class="card-Conteiner">
           <div class="card">
           <a href={pagina} target="_blank" rel="noopener noreferrer" class="card_texto">
             <img src={imagem} alt="" id='img'/>
             <p >{texto}</p>
             
           </a>
           </div>
            
        </div>
    );
}

export default Card;