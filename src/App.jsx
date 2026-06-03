import React from 'react'
import { useState } from 'react';


const App = () => {
  
  const [num, setNum] = useState(0);
  
  const numEncrement = () => {
    setNum(num + 1)
  }
  
  const numDecrement = () => {
    setNum(num - 1)
  }

  return (
    <div className='text-center border-2 p-10 m-50'>
      <h1 className='inline-flex border-b-2 mt-10 font-bold text-2xl'>Count Number</h1>
      <h1 className='m-10 border p-4 ml-50 mr-50 font-extrabold rounded-2xl'>{num}</h1>
      <div className='flex justify-center gap-10  '>

      <button className='border-2 p-5 rounded-2xl bg-blue-300' onClick={numEncrement}>Encrement</button>
      <button className='border-2 p-5 rounded-2xl bg-red-300' onClick={numDecrement}>Decrement</button>

      </div>
    </div>
  )
}

export default App