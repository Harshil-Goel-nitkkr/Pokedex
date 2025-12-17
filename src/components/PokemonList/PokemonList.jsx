import { useEffect, useState } from 'react'
import axios from 'axios'
import Pokemon from '../Pokemon/Pokemon'
import './PokemonList.css'
import Button from "../Button/Button";

function PokemonList(){
    const [pokemonList,setPokemonList] = useState([])
    const [next, setNext] = useState()
    const [prev, setPrev] = useState()
    const [url, setUrl] = useState('https://pokeapi.co/api/v2/pokemon/')
    const [loaded, setLoaded] = useState(false)

    useEffect(()=>{
        async function getData(){
            const result = await axios.get(url)
           
            const pokemonData = result.data
            
            setPrev(pokemonData.previous)
            setNext(pokemonData.next)

            const pokePromiseList = pokemonData.results.map((el)=>axios.get(el.url))
            console.log(pokePromiseList)

            const pokeDataList = await axios.all(pokePromiseList)
            console.log(pokeDataList)
            
            const pokeList = pokeDataList.map((el)=><Pokemon  name={el.data.species.name} imgSrc={el.data.sprites.other.dream_world.front_default} key={el.data.id} id={el.data.id}/>)
            setPokemonList(pokeList)
            console.log(loaded)
            setTimeout({},2000)
            setLoaded(true)
        }
        getData()
    },[url])

    return(
        <>
            {(loaded) ? 
                <>
                    <div className='pokemonListWrapper'>
                        {pokemonList}
                    </div>
                    <div className="navigation">
                        {(prev) ? 
                            <Button text="Prev" onClickHandler={()=>{
                                setLoaded(false)
                                setUrl(prev)
                            }}/>
                        :
                            ""}
                        {(next) ? 
                            <Button text="Next" onClickHandler={()=>{
                                setLoaded(false)
                                setUrl(next)
                            }}/>
                        :
                            ""}
                    </div>
                </>

            : 
                <><h1>Please Wait.</h1> <br /><h2>Your Data Is Being Loaded....</h2></>
            }
        </>
    )
}

export default PokemonList;