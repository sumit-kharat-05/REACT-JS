import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
const App = () => {
  return (
    <div>
      <div className="flex justify-between bg-amber-500">
        <h2 className="ml-5 font-semibold">SUMIT KHARAT</h2>
        <div className="flex gap-20 font-semibold mr-10 text-2xl">
          <a href="/">Home</a>
          <a href="/About">About</a>
          <a href="/Contact">Contact</a>
        </div>
      </div>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="About" element={<About />}></Route>
        <Route path="Contact" element={<Contact />}></Route>
      </Routes>
    </div>
  );
};

export default App;
