import React from 'react'

const Card = (props) => {
  return (
    <div className="parent">
      <div className="Card">
        <img
          src={props.img}
          alt=""
        />
        <h1>{props.user}</h1>
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Libero velit
          dolore ipsa neque ratione sed veritatis aliquid consequatur ut
          deserunt id minima, ea modi deleniti sit iure possimus eius rem!
        </p>
        <button>View Profile</button>
      </div>
    </div>
  )
}

export default Card