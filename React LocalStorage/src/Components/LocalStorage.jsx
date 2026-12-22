

const LocalStorage = () => {
    localStorage.setItem("user","Sumit");
    const data = localStorage.getItem("user");
    console.log(data);

    const user = {
        name:'sumit',
        age:21,
        city:'Nagpur'
    }
    localStorage.setItem('user',JSON.stringify(user));
    const result = JSON.parse(localStorage.getItem('user'));
    console.log(result);
    
  return (
    <div></div>
  )
}

export default LocalStorage