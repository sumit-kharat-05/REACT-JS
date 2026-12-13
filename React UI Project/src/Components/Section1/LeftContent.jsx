import { RiArrowRightUpLongFill } from "@remixicon/react";
const LeftContent = () => {
  return (
    <div className="h-full w-1/3 flex flex-col justify-between ">
      <div className="p-6">
        <h3 className="mb-8 text-6xl font-bold">
          Prospective <br /> <span>Customer</span>
          <br />
          Solution
        </h3>
        <p className="text-xl font-medium text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo totam
          aliquid maxime non recusandae debitis perferendis ullam suscipit quod
          dolorem aut harum nostrum explicabo nesciunt, nemo rerum, dicta
          molestias. Quod?
        </p>
      </div>

      <div>
        <RiArrowRightUpLongFill className="size-18" />
      </div>
    </div>
  );
};

export default LeftContent;
