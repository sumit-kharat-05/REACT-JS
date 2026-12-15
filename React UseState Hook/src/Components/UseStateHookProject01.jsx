import { useState } from "react";

const UseStateHookProject01 = () => {
  const [liked, setliked] = useState(false);

  return (
    <button className="m-2 p-2  text-6xl" onClick={() => setliked(!liked)}>
      {" "}
      {liked ? "❤️ Liked" : "🤍 Like"}
    </button>
  );
};

export default UseStateHookProject01;
