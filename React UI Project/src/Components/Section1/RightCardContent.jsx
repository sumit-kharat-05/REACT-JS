
import { RiArrowRightLongLine } from "@remixicon/react";
const RightCardContent = (props) => {
  return (
       <div className="absolute top-0 left-0 h-full w-full flex flex-col justify-between p-8">
        <h2 className="bg-white text-2xl font-semibold h-12 w-12 flex justify-center items-center rounded-full">{props.id}</h2>
        <div>
          <p className="text-lg leading-normal text-white mb-10">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores
            vel quidem id ea, rerum voluptatem!
          </p>
          <div className="flex flex-row">
            <button className="bg-blue-600 font-semibold text-white px-8 py-3 rounded-full">{props.tag}</button>
            <button className="bg-blue-600 font-semibold text-white px-4 py-4 rounded-full "><RiArrowRightLongLine /></button>
          </div>
        </div>
      </div>
  )
}

export default RightCardContent