import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
const Gallery = () => {
  const [UserData, setUserData] = useState([]);
  const [Index, setIndex] = useState(1);
  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${Index}&limit=10`,
    );
    setUserData(response.data);
  };

  useEffect(
    function () {
      getData();
    },
    [Index],
  );

  let printUserData = (
    <h3 className="font-semibold text-gray-400 top-1/2 left-1/2 absolute text-xl -translate-x-1/2 -translate-y-1/2">
      Loading ...
    </h3>
  );

  if (UserData.length > 0) {
    printUserData = UserData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <a href={elem.url} target="_blank">
            <div className="h-60 w-68 ml-2">
              <img
                className="h-full w-full overflow-hidden rounded-2xl object-cover"
                src={elem.download_url}
                alt=""
              />
            </div>
            <h3 className="font-bold text-lg text-center">{elem.author}</h3>
          </a>
        </div>
      );
    });
  }
  return (
    <div className="bg-black overflow-auto h-screen p-4 text-white mb-20">
      {/* <h2 className="fixed bg-red-600 text-5xl rounded-full w-16 h-16 pt-2 text-center">{Index}</h2> */}
      <div className="flex h-[80%] flex-wrap gap-5">{printUserData}</div>
      <div className="flex justify-center gap-6 items-center m-8 pt-5 ">
        <button
        style={{opacity:Index == 1 ? 0.5 : 1}}
          onClick={() => {
            if (Index > 1) {
              setIndex(Index - 1);
              setUserData([]);
            }
          }}
          className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold "
        >
          Prev
        </button>
        <h1 className="font-semibold">Page  {Index}</h1>
        <button
          onClick={() => {
            setIndex(Index + 1);
            setUserData([]);
          }}
          className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Gallery;
