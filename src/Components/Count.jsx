import React, { useState } from 'react';

const counter = () => {
  const [count,setCount] = useState(0)
  return (
    <div className='flex flex-col flex-wrap w-[300px] h-[250px] shadow-md gap-[30px] 
    shadow-[#7f6b6b] rounded-[9px] p-[20px] justify-center items-center'>
      <p className='text-3xl font-semibold mt-[10px] '>You clicked {count} times</p>
      <button className='shadow-lg flex flex-wrap shadow-black p-[5px] rounded-[10px] text-xl
       hover:bg-[#e6dcdc] transition duration-300'  onClick={()=>{
        setCount(count+1)
       }} >
        Click me!
      </button>
    </div>
  )
}

export default counter