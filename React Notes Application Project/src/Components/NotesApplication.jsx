const NotesApplication = () => {
  const submitHandler = (e) => {
    e.preventDefault();
    console.log("Form Submitted");
  };
  return (
    <div className="h-screen bg-black text-white p-10 lg:flex">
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
        />
        <textarea
          className=" px-5 py-2 border-2 rounded-2xl h-40 w-full font-medium"
          type="text"
          name=""
          id=""
          placeholder="Write Details ..."
        />
        <button className="bg-white text-black px-5 py-2 rounded-2xl w-full h-16 font-medium">
          Add Notes
        </button>
      </form>
      <div className="  p-10 lg:w-1/2 border-l-2">
        <h1 className="text-3xl font-bold">Your Notes</h1>
        <div className="flex flex-wrap  gap-5 mt-5 overflow-auto h-full">
          <div className="h-52 w-40 rounded-2xl  bg-white"></div>
          <div className="h-52 w-40 rounded-2xl bg-white"></div>
          <div className="h-52 w-40 rounded-2xl bg-white"></div>
        </div>
      </div>
    </div>
  );
};

export default NotesApplication;
