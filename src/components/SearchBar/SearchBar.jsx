import './SearchBar.css'
import Button from '../Button/Button';
import { useNavigate } from 'react-router';

function SearchBar(){
    const navigate = useNavigate()
    function search(){
        var el = document.getElementById("searchPokemon")
        const name = el.value
        console.log(name)
        
        navigate(`/${name}`)
    }
    return(
        <div className="searchWrapper">
            <input type="text" placeholder="Search for a Pokemon Name" id="searchPokemon" />
            <Button text="Search" onClickHandler={()=> search()}/>
        </div>
    )
}

export default SearchBar;