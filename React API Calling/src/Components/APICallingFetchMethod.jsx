
// async function getData()
// {
//   const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
//   console.log(response);
// }

const apiData = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  const data = await response.json();
  console.log(data);
}


const APICallingFetchMethod = () => {
  return (
    <div>
           <button className="w-26 h-12 p-2 m-5 bg-red-500 rounded" onClick={apiData}>Click</button>
    </div>
  )
}

export default APICallingFetchMethod















