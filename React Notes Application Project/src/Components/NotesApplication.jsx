import { useState } from "react";

const NotesApplication = () => {

  const [tittle, setTittle] = useState('');
  const [detailed, setDetailed] = useState('');
  const [task, setTask] = useState([])
  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];

    copyTask.push({tittle,detailed});
    setTask(copyTask);
    console.log(copyTask);
    

    setTittle('');
    setDetailed('');
  };
  return (
    <div className="h-full bg-black text-white p-10 lg:flex">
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
          onChange={(e)=>{
            setTittle(e.target.value)
          }}
        />
        <textarea
          className=" px-5 py-2 border-2 rounded-2xl h-40 w-full font-medium"
          type="text"
          name=""
          id=""
          placeholder="Write Details ..."
          value={detailed}
          onChange={(e)=>{
            setDetailed(e.target.value);
          }}
        />
        <button className="bg-white active:scale-95 text-black px-5 py-2 rounded-2xl w-full h-16 font-medium">
          Add Notes
        </button>
      </form>
      <div className="  p-10 lg:w-1/2 lg:border-l-2">
        <h1 className="text-3xl font-bold">Your Notes</h1>
        <div className="flex flex-wrap justify-start item-start gap-3 text-wrap mt-5 overflow-auto h-full ">
          {task.map(function(elem,idx){
            return <div key={idx} className="h-96 w-68 rounded-2xl text-black overflow-hidden bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLF739z4xHNsg_KRIlzZlY01DaomN8-XxIb2_A8251lg&s=10')] bg-cover py-6 px-4">
              <h3 className="leading-tight text-xl font-bold">{elem.tittle}</h3>
              <p className="leading-tight text-xl font-medium text-gray-500 mt-2">{elem.detailed}</p>
            </div>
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
