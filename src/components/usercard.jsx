import React from 'react'

const Usercard = ({title, description, btnText,ratingStar }) => {
    function click(){
        alert(`clicked ${btnText}`);
    }
  return (
     <div className='parent'>
      <div className="card-body">
        <div className="card-title">
          <h3>{title}</h3>
        </div>
        <div className="card-description">
          <p>{description}</p>
        </div>
        <div className="card-btn">
          <button onClick={click}>{btnText}</button>
        </div>
        <div className="rating">
          <p>{ratingStar}</p>
        </div>
      </div>
    </div>
  )
}

export default Usercard