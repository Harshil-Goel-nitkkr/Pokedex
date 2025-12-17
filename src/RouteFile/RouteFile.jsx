import { Route, Routes } from "react-router";
import Pokedex from "../components/Pokedex/Pokedex";
import PokemonCard from "../components/PokemonCard/PokemonCard";

function RouteFile(){
    return(
        <Routes>
            
            <Route path="/" element={<Pokedex/>} />
            <Route path='/:id' element = {<PokemonCard />}/>
        </Routes>
    )
}

export default RouteFile;