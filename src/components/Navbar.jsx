import React from 'react'
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Navbar(props) {

    const {handleNavSearch,onClickSearchButn} = props

    const [search,setSearch] = useState("")

    function handleSearch(e){
      setSearch(e.target.value)
      handleNavSearch(search)
    }

    function searchButn(){
      onClickSearchButn()
    }
    

    const navigate = useNavigate();

    function logout(){
        Cookies.remove("jwt_token")
        navigate("/login")
    }

    function goToHome(){
        navigate("/")
    }
    function goToProfile(){
        navigate("/profile")
    }

  return (
    <div className='flex justify-between border-b-2 p-3 border-gray-200'>
      <div className='flex ml-20 w-50'>
        <img className='h-8' src='https://res.cloudinary.com/dak7gtph6/image/upload/v1752295100/logo_n05zia.jpg'/>
        <p className='self-center font-bold text-lg ml-4'>Insta Share</p>
      </div>
      <div className='mr-3 w-150 flex justify-around self-center'>
        <div className='flex self-center'>
            <input className='h-8 border-gray-300 border-2 p-2' type='text'onChange={(e)=>handleSearch(e)}/>
            <div className='bg-gray-300 h-8 w-10 flex justify-center' onClick={searchButn}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="self-center text-gray-400 size-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
            </div>
        </div>
        <p className='self-center cursor-pointer' onClick={goToHome}>Home</p>
        <p className='self-center cursor-pointer' onClick={goToProfile}>Profile</p>
        <button className='w-25 h-10 rounded-sm bg-blue-500 text-white' onClick={logout}>Logout</button>
      </div>
    </div>
  )
}

export default Navbar
