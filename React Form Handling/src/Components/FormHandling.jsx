const FormHandling = () => {
  function submitHandler(e) {
    e.preventDefault();
    console.log("Form Submitted");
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
        />
        <br />
        <button className="bg-gray-300 border-2 m-3 p-3 rounded-2xl w-36 font-semibold">
          Submit
        </button>
      </form>
    </div>
  );
};

export default FormHandling;
