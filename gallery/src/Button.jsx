import React from 'react'

const Button = ({ title,onClick }) => {
  return (
    <div>
        <button className='w-[30px] h-[30px] shadow-2xl bg-gray-500 cursor-pointer ms-4' onClick={onClick}>
          {title}
        </button>
    </div>
  )
}

export default Button