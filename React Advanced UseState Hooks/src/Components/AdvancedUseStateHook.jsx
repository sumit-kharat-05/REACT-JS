import { useState } from "react";
const AdvancedUseStateHook = () => {
  const [num, setnum] = useState({ user: "sumit", age: 21 });

  const btnClicked = () => {
    // const newNum = { ...num };
    // newNum.user = "Sumit Kharat";
    // setnum(newNum);

    setnum(prev=>({...prev,user:'Sumit Kharat'}))
  };
  return (
    <div>
      <h1 className="text-8xl p-3 m-1  rounded-2xl ">
        Value Of Name is {num.user},{num.age}
      </h1>
      <button
        className="px-2 py-1 rounded-2xl bg-gray-200 m-4 w-48 h-12 border-2"
        onClick={btnClicked}
      >
        Click Here
      </button>
    </div>
  );
};

export default AdvancedUseStateHook;
