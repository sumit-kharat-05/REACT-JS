import { useState } from 'react';

const UseStateHook = () => {
  const [num, setnum] = useState(10)
  const [userName, setuserName] = useState('Sumit');
  function changeNum()
  {
    setnum(20);
    setuserName('Sumit Kharat')
  }
  return (
    <div>
      <h1 className="text-8xl p-3 m-1  rounded-2xl ">Value Of a is {num} </h1><br />
      <h1 className="text-8xl p-3 m-1  rounded-2xl ">Value Of Name is {userName} </h1>
      <button className="px-2 py-1 rounded-2xl bg-gray-200 m-4 w-48 h-12 border-2" onClick={changeNum}>Click Here</button>
      
    </div>
  )
}

export default UseStateHook





