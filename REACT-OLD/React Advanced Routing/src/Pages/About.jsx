import { Navigate, useNavigate } from "react-router-dom";

const About = () => {
 
    let navigate = useNavigate()
  return (
    <div>
        <button onClick={()=>
            navigate('/')
        } className="text-xl font-semibold bg-green-800 px-4 py-2 rounded m-2 translate-x-[1350px] active:scale-95">Return Home</button>
      <h3 className="text-5xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 underline font-bold">About Page</h3>
    </div>
  );
};

export default About;
