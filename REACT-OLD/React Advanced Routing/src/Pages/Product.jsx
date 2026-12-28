import { Link, Outlet } from "react-router-dom";
import Men from "./Men";
import Women from "./Women";

const Product = () => {
  return (
    <div>
      {/* <h3 className="text-5xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 underline font-bold">
        Product Page
      </h3> */}
      <div className="flex py-4 justify-center gap-10">
           <Link className="text-xl font-semibold" to='/Product/Men'>Men</Link>
           <Link className="text-xl font-semibold" to='/Product/Women'>Women</Link>
      </div>
      <Outlet/>
    </div>
  );
};

export default Product;
