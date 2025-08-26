import React from 'react'
import { useState } from 'react'
import Cookies from 'js-cookie'
import { useNavigate } from 'react-router-dom';



export default function LoginPage() {

    const [username,setUsername] = useState('');
    const [password,setPassword] = useState('');
    const [errorMsg,setErrorMsg] = useState('');

    const navigate = useNavigate();

    async function onSubmitForm(event){
        event.preventDefault();
        const userDetails = {username,password}
        const url = 'https://apis.ccbp.in/login'
        const options = {
            method:'POST',
            body: JSON.stringify(userDetails)
        }
        const response = await fetch(url,options)
        const data = await response.json()
        if(data.jwt_token != undefined){
            console.log("ok")
            setErrorMsg("")
            Cookies.set('jwt_token',data.jwt_token, {replace:true,expires:30})
            navigate("/")
        }
        else{
            console.log("not ok")
            setErrorMsg("Username or Password is invalid")
            navigate("/login")
        }

    }


  return (
    <div className='flex justify-evenly items-center h-screen'>
      <img src='https://res.cloudinary.com/dak7gtph6/image/upload/v1752294671/Illustration_vud2ja.jpg'></img>
      <form className='w-120 h-120 rounded-lg shadow-xl' onSubmit={onSubmitForm}>
        <div className='flex flex-col justify-evenly items-center h-full'>
            <div className='flex flex-col justify-center mb-5'>
                <img className='self-center' src='https://res.cloudinary.com/dak7gtph6/image/upload/v1752295100/logo_n05zia.jpg'/>
                <h1 className='text-2xl font-bold'>Insta Share</h1>
            </div>
            <div>
                <p className='text-xs font-bold mb-2'>USERNAME</p>
                <input value={username} className='bg-gray-200 h-10 w-90 pl-4' type='text' placeholder='username' onChange={(e)=>setUsername(e.target.value)}></input>
            </div>
            <div>
                <p className='text-xs font-bold mb-2'>PASSWORD</p>
                <input value={password} className='bg-gray-200 h-10 w-90 pl-4' type='password' placeholder='password' onChange={(e)=>setPassword(e.target.value)}></input>
                <div>
                    <p className='text-red-600 '>{errorMsg}</p>
                </div>
            </div>
            <button type='submit' className='bg-blue-500 text-white font-bold w-90 h-10 rounded-lg'>Login</button>
        </div>
      </form>
    </div>
  )
}
