import React, { useState } from 'react'
import Navbar from './Navbar';
import Posts from './Posts';
import Cookies from 'js-cookie';
import { useEffect } from 'react';
import { PuffLoader } from 'react-spinners';

export default function Home() {
    
    const [stories,setStories] = useState([]);

    const [search,setSearch] = useState("");

    const [trigger,setTrigger] = useState(false)

    const [loading,setLoading] = useState(false)

    function fetchData(){
        async function fn(){
            const jwtToken = Cookies.get('jwt_token')
            const url = "https://apis.ccbp.in/insta-share/stories"
            const options = {
                method:"GET",
                headers:{
                    "Content-Type":'application/json',
                    Authorization: `Bearer ${jwtToken}`
                }
            }
            const response = await fetch(url,options)
            const data = await response.json()
            const storiesArray = data.users_stories
            setStories(storiesArray);
            setLoading(true)
        }
        fn();
    }


    function handleNavSearch(inputItem){
        setSearch(inputItem)
    }

    function onClickSearchButn(){
        setTrigger(!trigger)
    }

    useEffect(fetchData,[])

    function Stories(){
        return(
            <>
                {loading?
                <div className='flex justify-center gap-5 w-260 mt-10 mb-10'>
                    {stories.map((eachStory) => {
                        return  <div className='flex flex-col items-center text-center w-20'>
                                    <img className='rounded-4xl h-14 mb-2 border-3 border-pink-600' src={`${eachStory.story_url}`}></img>
                                    <h1 className='text-sm'>{eachStory.user_name.split(" ")[0]}</h1>
                                </div>
                    })}
                </div>:
                <div className='flex flex-col justify-center items-center h-screen'>
                    <PuffLoader color="#000000" />
                </div>
                }
            </>
        ) 
    }

  return (
    <>
        {loading?
        <div>
            <Navbar  handleNavSearch={handleNavSearch} onClickSearchButn={onClickSearchButn}/>
            <div className='flex flex-col items-center w-full h-screen'>
                <Stories/>
                <Posts search={search} trigger={trigger}/>
            </div>
        </div>:
        <div className='flex flex-col justify-center items-center h-screen'>
          <PuffLoader color="#000000" />
        </div>
        }
        

    </>
  )
}
