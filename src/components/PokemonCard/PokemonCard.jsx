import { useEffect, useState } from 'react';
import './PokemonCard.css'
import { useParams } from 'react-router';
import axios from 'axios';
import TypeBlock from '../TypeBlock/TypeBlock';

function PokemonCard(){
    const {id} = useParams()
    const [component,setComponent] = useState(<h1>Fetching Your data</h1>)
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`
    

    useEffect(()=>{
        async function getData(){
            try{
                const result = await axios.get(url)
                console.log(result)

                var details = {
                    imgSrc : result.data.sprites.other.dream_world.front_default,
                    name : result.data.forms[0].name,
                    id : result.data.id,
                    height : result.data.height | "Not Defined",
                    types : result.data.types.map((el)=>el.type.name),
                    weight : result.data.weight | "Not Defined",
                    attack : result.data.stats[1].base_stat | "Not Defined",
                    defence : result.data.stats[2].base_stat | "Not Defined",
                    speed :result.data.stats[5].base_stat | "Not Defined"
                }
            
                console.log(details)
                setComponent(( <div className='card'>
                    <img src={details.imgSrc} alt="Pokemon_image" />
                    <h2 className='poke-details-name'>{details.name}</h2>
                    <h2 className='poke-details-id'>Id : {details.id}</h2>
                    <h2 className='poke-details-height'>Height : {details.height}</h2>
                    <h2 className='poke-details-weight'>Weight : {details.weight}</h2>
                    <h2 className='poke-details-attack'>Attack : {details.attack}</h2>
                    <h2 className='poke-details-defence'>Defence : {details.defence}</h2>
                    <h2 className='poke-details-speed'>Speed : {details.speed}</h2>
                    <div className='poke-details-types'>{details.types.map((el)=><TypeBlock type={el}/>)}</div>
                </div>))
            }
            catch(error){
                console.log(error)
                setComponent(<h1>Pokemon Not Found..</h1>)
            }

            
        }
        getData()
           
    },[])

    return(
        <div >
            {component}
        </div>
    )
}

export default PokemonCard;