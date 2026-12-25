import React from 'react'

const Todos = ({todos,handleDelete}) => {
  return (
  <div className='flex flex-col gap-2 w-full max-w-[500px] mt-4' >
    {
       todos.length>0?(todos.map((item,index) =>(
        <div key={item.id ?? index} className='flex items-center justify-between border border-gray-300 rounded-md px-3 py-2'>
            <span>{item.task}</span>
    <div className='flex gap-2'>
              <button onClick={()=>handleDelete(item.id)} className='bg-red-600 rounded-sm p-1.5'>Delete</button>
              <button className='bg-green-600 rounded-sm p-1.5'>Edit</button>
            </div>
    </div>
    
      ) )):(<p>No items yet.</p>)
    }</div>
  )
}

export default Todos

