import axios from "axios";
import { useState } from "react";

const APICallingAxiosMethod = () => {
  const [data, setData] = useState([]);
  const getData = async () => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts",
    );
    setData(response.data);
  };
  return (
    <div>
      <button
        className="w-26 h-12 p-2 m-5 bg-red-500 rounded"
        onClick={getData}
      >
        Click
      </button>
      <div>
        {data.map(function (elem, idx) {
          return <h3>Hello{idx}</h3>;
        })}
      </div>
    </div>
  );
};

export default APICallingAxiosMethod;
