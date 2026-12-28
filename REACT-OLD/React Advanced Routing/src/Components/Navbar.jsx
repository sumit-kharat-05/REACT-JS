import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex justify-between py-4 px-8 bg-cyan-700">
      <h3 className="text-xl font-bold">SUMIT KHARAT</h3>
      <div className="flex gap-10">
        {/* <a className="font-bold text-lg" href="/">Home</a>
        <a className="font-bold text-lg"  href="/About">About</a>
        <a className="font-bold text-lg"  href="/Product">Product</a>
        <a className="font-bold text-lg"  href="/Courses">Courses</a>
        <a className="font-bold text-lg"  href="/Contact">Contact</a> */}

        <Link className="font-bold text-lg" to="/">
          Home
        </Link>
        <Link className="font-bold text-lg" to="/About">
          About
        </Link>
        <Link className="font-bold text-lg" to="/Product">
          Product
        </Link>
        <Link className="font-bold text-lg" to="/Courses">
          Courses
        </Link>
        <Link className="font-bold text-lg" to="/Contact">
          Contact
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
