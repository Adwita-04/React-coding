import React from 'react'
import { useState } from 'react'
import Todos from './Components/Todos';
const App = () => {
  const [task,setTask]= useState("");
  const [todos,setTodos]=useState([]);
  const handleAdd = () => {
    if(!task)return;
// array of objects
    setTodos((prev) => [...prev,{ id: crypto.randomUUID(), task}]) 
    setTask("") 
  }
  const handleDelete = (id)=>{
    if(!todos)return;
    setTodos((prev)=>prev.filter((todo)=>todo.id !==id))
  }
  return (
    <div className='flex items-center justify-center flex-col'>
    <div className='flex items-center justify-center mt-[20px] flex-col'>
      <h1 className='font-bold text-4xl'>TODO LIST</h1>
   <hr className='w-full border-gray-400 mt-2 h-[20px] border-t-4' />
   <input type='text' placeholder='add items....' className="border border-gray-400 rounded-md px-3 py-2 focus:outline-none focus:border-black w-[500px]"
   onChange={(e)=>setTask(e.target.value)} value={task}/>
   <button className='bg-blue-800 rounded-sm mr-[400px] mt-[10px] w-[70px] text-white' onClick={handleAdd}>Add</button>
    </div><Todos todos={todos} handleDelete={handleDelete} /></div>
  )
}

export default App