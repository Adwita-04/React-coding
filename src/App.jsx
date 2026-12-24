import React from 'react'
// import './App.css';
import { useState } from 'react'
function App () {
  const [count,setCount]=useState(0);
  const [showPassword ,setShowPassword ]=useState(false);
  return (
    <div className='text-white mt-[20px] flex items-center justify-center flex-col'>
      <h1 className='text-center text-4xl'>Count={count}</h1>
      <div className='flex items-center justify-center gap-2.5 flex-row'>
        <button onClick={() =>setCount(count+1)}>Increment</button>
       
        <button 
          onClick={() => setCount((prev) => (prev > 0 ? prev - 1 : 0))}
          disabled={count === 0}
        >
          Decrement
        </button>

        <button onClick={() =>setCount(0)}>Reset</button>
      </div>
    <div >
      <input 
        type={showPassword ? 'text' : 'password'} 
        placeholder="Enter password" 
      />
      <button 
        type="button" 
        onClick={() => setShowPassword((prev) => !prev)}
      >
        {showPassword ? 'HideIcon' : 'ShowIcon'}
      </button>
    </div>
    </div>
  )
}

export default App