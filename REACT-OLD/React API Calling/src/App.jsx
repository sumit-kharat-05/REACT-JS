import APICallingAxiosMethod from "./Components/APICallingAxiosMethod"
import APICallingFetchMethod from "./Components/APICallingFetchMethod"



const App = () => {
  return (
    <div className="flex">
      <APICallingFetchMethod/>
      <APICallingAxiosMethod/>
    </div>
  )
}

export default App