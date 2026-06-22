import React from 'react'
import {useState,useEffect} from 'react'
const App = () => {
  const [Counter, setCounter] = useState(0)
  useEffect(()=>{
    document.title=`${Counter} new messages`

  })
  return (
    <div>
      <h1>{Counter} new messages</h1>
      <button onClick={()=>{setCounter(m=>m+1)}}>click here </button>
    </div>
  )
}

export default App