import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function PageNotFound() {

    const navigate = useNavigate();
    

  return (
    <div className='border-2 flex flex-col justify-center items-center h-screen text-center gap-3'>
      <img className='' src='https://res.cloudinary.com/dak7gtph6/image/upload/v1755007690/erroring_1_ho4klt.png'></img>
      <p className='font-bold text-2xl'>Page Not Found</p>
      <p className='text-gray-500'>we are sorry, the page you requested could not be found.<br></br>Please go back to the homepage.</p>
      <button className='bg-blue-400 text-white h-10 w-30 rounded-lg' onClick={()=>navigate("/")}>Go To Home</button>
    </div>
  )
}
