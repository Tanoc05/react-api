import { useState,useEffect } from 'react'
import ActorCard from './ActorCard';
import axios from 'axios'

//non ancore completato

function App() {

  const [actors,setActors] = useState([]);

  function fetchActors(){
    axios.get("https://lanciweb.github.io/demo/api/actors/")
    .then(res => setActors(prev => [...prev, ...res.data]))
    .catch(err => console.log(err));
  }

  function fetchActress(){
    axios.get("https://lanciweb.github.io/demo/api/actresses/")
    .then(res => setActors(prev => [...prev, ...res.data]))
    .catch(err => console.log(err));
  }

  useEffect(() => {
    fetchActors();
    fetchActress();
  },[])

  return (
    <>
      <div className='bg-slate-300 grid grid-cols-3 gap-3 mx-auto'>
        {actors.map((actor) => (
          <ActorCard key={actor.id} actor={actor}/>
        ))}
      </div>
    </>
  )
}

export default App
