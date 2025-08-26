import { useEffect, useState } from "react"
import Navbar from "./Navbar"
import Cookies from "js-cookie"
import { useParams } from "react-router-dom"
import { PuffLoader } from "react-spinners"
//https://apis.ccbp.in/insta-share/my-profile

export default function Profile() {

  const {id} = useParams()
  let url = ""

  if(id){
     url = `https://apis.ccbp.in/insta-share/users/${id}`
  }
  else{
     url = "https://apis.ccbp.in/insta-share/my-profile"

  }

  const [data,setData] = useState({})
  const [loading,setLoading] = useState(true)


  
  function getData(){
    async function fn() {
      const jwtToken = Cookies.get('jwt_token')
      const options={
        method:"GET",
        headers:{
          "Content-Type":"application/json",
          Authorization: `Bearer ${jwtToken}`
        }
      }
      const res = await fetch(url,options)
      const data = await res.json()
      if(id){
        setData(data.user_details)
      }
      else{
        setData(data.profile)
      }
      setLoading(false)
    }
    fn()
  }

  console.log(data)
  useEffect(getData,[id])




  return (
    <>
      <Navbar></Navbar>
      {loading?(
        <div className='flex flex-col justify-center items-center h-screen'>
          <PuffLoader color="#000000" />
        </div>
      ):(
        <div className="flex flex-col items-center mt-10">
          <div className="flex flex-col items-center w-200 self-center h-screen">
            <div className="flex relative w-200">
              <img className="h-50 rounded-full" src={`${data.profile_pic}`}></img>
              <div className="absolute left-60 h-50 flex flex-col justify-between">
                <p className="text-4xl">{data.user_name}</p>
                <div className="flex justify-between w-90">
                  <p><span className="font-bold">{data.posts_count}</span> posts</p>
                  <p><span className="font-bold">{data.followers_count}</span> followers</p>
                  <p><span className="font-bold">{data.following_count}</span> following</p>
                </div>
                <p className="font-bold text-lg">{data.user_id}</p>
                <p className="text-lg">{data.user_bio}</p>
              </div>
            </div>
            <div className="flex self-start mt-15">
              {(data.stories)?.map((story)=>{
                return <img className="h-15 rounded-4xl mr-7 border-3 border-pink-700" src={`${story.image}`}></img> 
              })}
            </div>
            <hr className="border-gray-200 w-full mt-10"></hr>
            <div className="self-start">
              <div className="flex justify-between self-start w-20 mt-5">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 self-center">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 7.125C2.25 6.504 2.754 6 3.375 6h6c.621 0 1.125.504 1.125 1.125v3.75c0 .621-.504 1.125-1.125 1.125h-6a1.125 1.125 0 0 1-1.125-1.125v-3.75ZM14.25 8.625c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v8.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 0 1-1.125-1.125v-8.25ZM3.75 16.125c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125h-5.25a1.125 1.125 0 0 1-1.125-1.125v-2.25Z" />
                </svg>
                <p className="font-bold text-xl self-center">Posts</p>
              </div>
              <div className="w-200 min-h-80 flex justify-center items-center">
                {data.posts?(
                  <div className="grid grid-cols-3 gap-5 ">
                    {(data.posts)?.map((post)=>{
                      return <img className="h-63" src={`${post.image}`}></img> 
                    })}
                  </div>
                ):(
                  <div className="flex flex-col items-center">
                    <div className="border-2 rounded-4xl h-25 w-25 flex justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-10 self-center">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
                      </svg>
                    </div>
                    <p className="text-2xl">No posts yet</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
