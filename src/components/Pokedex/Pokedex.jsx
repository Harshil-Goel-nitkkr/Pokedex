import SearchBar from "../SearchBar/SearchBar";
import PokemonList from '../PokemonList/PokemonList'
import './Pokedex.css'




function Pokedex(){

    return(
        <div className="pokedexWrapper">
            <SearchBar />
            <PokemonList />
            
        </div>
        
    )
}

export default Pokedex;