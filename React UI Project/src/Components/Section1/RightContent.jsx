import RightCard from "./RightCard"


const RightContent = (props) => {
  return (
    <div id="right" className="h-full overflow-x-auto rounded-4xl flex flex-nowrap gap-4 p-6 w-3/4 bg-gray-200 mr-5">
      {props.user.map(function(elem){
         return <RightCard id={elem.id} img={elem.img} tag={elem.tag}/>
      })}
       
    </div>
  )
}

export default RightContent