import { Route, Routes } from "react-router-dom";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Product from "./Pages/Product";
import Contact from "./Pages/Contact";
import NotFileFound from "./Pages/NotFileFound";
import Men from "./Pages/Men";
import Women from "./Pages/Women";
import Courses from "./Pages/Courses"
import CourseDetail from "./Pages/CourseDetail"
const App = () => {
  return (
    <div className="h-screen bg-black text-white overflow-hidden">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/About" element={<About />}></Route>
        <Route path="/Product" element={<Product />}>
          <Route path="Men" element={<Men />}></Route>
          <Route path="Women" element={<Women />}></Route>
        </Route>
        <Route path="/Courses" element={<Courses />}>
          <Route path="/Courses/:id" element={<CourseDetail />}></Route>
        </Route>

        <Route path="/Contact" element={<Contact />}></Route>

        <Route path="*" element={<NotFileFound />}></Route>
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
