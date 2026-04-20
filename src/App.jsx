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
    <div className='bg-slate-600 text-white text-center py-3'>
      wonderful cast
    </div>
    <div className='text-center my-6'>
      <h2 className='text-[40px] font-bold mt-2'>Actors</h2>
      <p className='font-medium'>list of actors fetched by api</p>
    </div>
    <div className='w-[90%] mt-4 mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-y-4'>
      {actors.map((actor , i) => (
        <ActorCard key={i} actor={actor}/>
        //non metto come key l'id perche non e univoco
      ))}
    </div>
  
      
    </>
  )
}

export default App
