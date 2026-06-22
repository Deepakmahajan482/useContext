import React from 'react'
import {useContext} from 'react';
import { loginContext } from './App';

const SinglePost = () => {
  const content=useContext(loginContext);
  console.log(content)
  return (
    <div>bkhbhkb</div>
  )
}

export default SinglePost