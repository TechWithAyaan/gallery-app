import React from 'react'

const Card = ({img,name}) => {
  return (
    <div>
        <div className="fle">
            <div className="card w-[400px] h-[600px] shadow-2xl flex flex-col justify-center rounded-3xl">
                <img src={img} alt="" className='w-[100%] h-[500px] rounded-t-3xl' />
            <h1 className='text-2xl font-bold ms-2 mt-3'>{name}</h1>
            </div>
        </div>
    </div>
  )
}

export default Card