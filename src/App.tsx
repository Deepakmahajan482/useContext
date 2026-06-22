import React from 'react'
import {createContext} from 'react'
import Manage from './Manage';

export const loginContext=createContext({name:"",class:""});
const App = () => {

  return (
    <loginContext.Provider value={{name:"deepak",class:"deeak"}}>
    <div>
      <h1> new messages</h1>
      <button>click here </button>
      <Manage/>
    </div>
    </loginContext.Provider>
  )
}

export default App