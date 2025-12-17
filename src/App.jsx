import { BrowserRouter } from 'react-router'
import './App.css'
import Pokedex from './components/Pokedex/Pokedex.jsx'
import RouteFile from './RouteFile/RouteFile.jsx'

function App() {
  
  return (
    <>
      <BrowserRouter>
        <div className='appWrapper'>
          <h1>POKEDEX</h1>
          <RouteFile/>
          
        </div>
        </BrowserRouter>

    </>
  )
}

export default App
