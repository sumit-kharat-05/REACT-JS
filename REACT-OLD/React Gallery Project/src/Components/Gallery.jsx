import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
const Gallery = () => {
  const [UserData, setUserData] = useState([]);
  const [Index, setIndex] = useState(1)
  const getData = async () => {
    const response = await axios.get(
      "https://picsum.photos/v2/list?page=5&limit=20",
    );
    setUserData(response.data);
  };

  useEffect(function ()
   {
    getData();
   }, []);

  let printUserData = <h3 className="font-bold text-gray-100 text-xs ">User Not Available</h3>

  if (UserData.length > 0) {
    printUserData = UserData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <a href={elem.url} target="_blank">
            <div className="h-40 w-44 ">
              <img
                className="h-full w-full overflow-hidden rounded-2xl object-cover"
                src={elem.download_url}
                alt=""
              />
            </div>
            <h3 className="font-bold text-lg ">{elem.author}</h3>
          </a>
        </div>
      );
    });
  }
  return (
    <div className="bg-black overflow-auto h-screen p-4 text-white mb-20">
      <h2 className="fixed bg-red-600 text-5xl rounded-full w-16 h-16 pt-2 text-center">{Index}</h2>
      <div className="flex flex-wrap gap-5">{printUserData}</div>
      <div className="flex justify-center gap-6 items-center m-4 pt-5">
         <button onClick={()=>{
             if (Index > 1) {
                setIndex(Index -1);
             }
         }} className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold ">Prev</button>
         <button onClick={()=>{
                setIndex(Index + 1);         
         }} className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold">Next</button>
      </div>
    </div>
  );
};

export default Gallery;
