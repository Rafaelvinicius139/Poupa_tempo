import { Link } from "react-router-dom";

import "./Header.css"

import Logo from "../../img/logo.svg";

function Header(){

    return(

        <header id="topo">
            <div id="Logos"><h1>Poupa Tempo</h1></div>
            <nav>
               <Link class="menu" to="/">Home</Link>
               <Link class="menu" to="/Multas">Multas</Link>
               <Link class="menu" to="/agendamentos">Agendamentos</Link>
                <Link class ="menu" to="/requerimentos">Requerimentos</Link>
            </nav>
                
        </header>
    )
}

export default Header;