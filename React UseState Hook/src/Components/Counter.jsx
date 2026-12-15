import { useState } from "react";

const Counter = () => {
  const [Num, setNum] = useState(0)

  function Increase() {
    setNum(Num+1);
  }

  function Decrease() {
    setNum(Num-1);
  }
  return (
    <div>
      <h1 className="bg-gray-600 w-66 h-68 m-4 rounded-2xl text-9xl text-center pt-18 font-semibold">
        {Num}
      </h1>
      <button className="bg-gray-500 w-32 h-14 ml-4 m-2  rounded-2xl" onClick={Increase}>
        Increase
      </button>
      <button className="bg-gray-500 w-32 h-14  rounded-2xl" onClick={Decrease}>Decrease</button>
    </div>
  );
};

export default Counter;
