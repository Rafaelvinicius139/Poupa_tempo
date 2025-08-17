import {Routes, Route} from 'react-router-dom';
import Home from '../Pages/Home.jsx';   
import Agendamentos from '../Pages/agendamentos.jsx';   
import Multas from '../Pages/Multas.jsx';
import Requerimentos from '../Pages/requerimentos.jsx';



function AppRoutes(){

    return(
        <Routes>
            <Route path="/" element={<Home />} />    
            <Route path="/agendamentos" element={<Agendamentos />} />
            <Route path="/Multas" element={<Multas />} />
            <Route path="/requerimentos" element={<Requerimentos/>} />
        </Routes>
    )
}

export default AppRoutes;