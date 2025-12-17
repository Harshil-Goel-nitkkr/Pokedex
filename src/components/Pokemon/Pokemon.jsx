
import { useEffect } from 'react';
import './Pokemon.css'
import { Link } from "react-router";

function Pokemon({name,imgSrc,id}){
    useEffect(()=>console.log(id))

    return(
        
        <div className="pokemonWrapper">
            <Link to={`/${id}`} className='linkWrapper'> 
                <h2 className="name">{name}</h2>
                <img src={imgSrc} alt={name} />
            </Link>
        </div>
        
    )
}

export default Pokemon;