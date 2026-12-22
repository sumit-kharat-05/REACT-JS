import { useState } from "react";

const NotesApplication = () => {
  const [tittle, setTittle] = useState("");
  const [detailed, setDetailed] = useState("");
  const [task, setTask] = useState([]);
  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];

    copyTask.push({ tittle, detailed });
    setTask(copyTask);
 

    setTittle("");
    setDetailed("");
  };

  const deleteNote = (idx)  => {
    const copyTask = [...task];
    copyTask.splice(idx,1);
    setTask(copyTask);
    
  }
  return (
    <div className="min-h-screen lg:h-screen bg-black text-white p-6 lg:p-10 lg:flex">
      <form
        className="flex flex-col lg:w-1/2 gap-4 items-start  p-10 "
        onSubmit={(e) => {
          submitHandler(e);
        }}
      >
        <input
          className="  px-5 py-2 border-2 rounded-2xl w-full h-22 font-medium"
          type="text"
          placeholder="Enter Notes Heading "
          value={tittle}
          onChange={(e) => {
            setTittle(e.target.value);
          }}
        />
        <textarea
          className=" px-5 py-2 border-2 rounded-2xl h-40 w-full font-medium"
          type="text"
          name=""
          id=""
          placeholder="Write Details ..."
          value={detailed}
          onChange={(e) => {
            setDetailed(e.target.value);
          }}
        />
        <button className="bg-white active:scale-95 text-black px-5 py-2 rounded-2xl w-full h-16 font-medium">
          Add Notes
        </button>
      </form>
      <div className="p-6 lg:p-10 lg:w-1/2 lg:border-l-2 flex flex-col lg:h-full">
        <h1 className="text-3xl font-bold">Your Notes</h1>
        <div  className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-5 overflow-y-auto flex-1 content-start pr-2">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                 className="flex justify-between items-start flex-col h-62 w-full rounded-2xl relative text-black overflow-hidden bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLF739z4xHNsg_KRIlzZlY01DaomN8-XxIb2_A8251lg&s=10')] bg-cover pt-9 pb-4 px-4"
              >
                <div>
                  <h3 className="leading-tight text-xl font-bold">
                    {elem.tittle}
                  </h3>
                  <p className="leading-tight text-xl font-medium text-gray-500 mt-2">
                    {elem.detailed}
                  </p>
                </div>
                <button onClick={ () => {
                  deleteNote(idx);
                }} className="w-full bg-red-600 text-white rounded-xl h-10 py-1 active:scale-95 cursor-pointer">
                  Delete Note
                </button>
              </div>
            );
          })}

          {/* 
          <div className="h-52 w-40 rounded-2xl bg-white"></div>
          <div className="h-52 w-40 rounded-2xl bg-white"></div> */}
        </div>
      </div>
    </div>
  );
};

export default NotesApplication;
