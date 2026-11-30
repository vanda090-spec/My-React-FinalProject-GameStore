import { useState } from 'react'
import { useAxios } from '../Services/GameStore.jsx';



function App() {

  const api = useAxios();



  return (
    <> 
     <div>
            <h1>Game Store</h1>
        </div>
    </>
  )
}

export default App
