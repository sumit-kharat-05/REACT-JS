import { useState } from "react";

const TwoWayBinding = () => {

const [tittle, setTittle] = useState('')

  function submitHandler(e) {
    e.preventDefault();
    console.log("Form Submitted By",tittle);
    setTittle('');
  }
  return (
    <div>
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
      >
        <input
          className="border-2 m-3 p-3 rounded-2xl w-88 font-semibold"
          type="text"
          placeholder="Enter Your Name"
          value={tittle}
          onChange={(e)=>{
            setTittle(e.target.value);
          }}
        />
        <br />
        <button className="bg-gray-300 border-2 m-3 p-3 rounded-2xl w-36 font-semibold">
          Submit
        </button>
      </form>
    </div>
  );
};

export default TwoWayBinding;
