import { useContext } from "react"
import { themeContext } from "../Context/ContextAPI"


const Navbar2 = (props) => {
  const data = useContext(themeContext);
console.log(data);
  return (
    <div className="flex gap-10 text-xl mr-4">
        <h4 className="font-semibold">Home</h4>
        <h4 className="font-semibold">About</h4>
        <h4 className="font-semibold">Services</h4>
        <h4 className="font-semibold">Contact</h4>
        <h4>{props.theme}</h4>
    </div>
  )
}

export default Navbar2