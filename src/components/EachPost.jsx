import React, { useState } from 'react'
import Cookies from 'js-cookie'
import { useNavigate } from 'react-router-dom'

export default function EachPost(props) {
    const {eachPost} = props
    const [likeStatus,updateLikeStatus] = useState(false)
 
    const navigate = useNavigate()

    function likeButn() {
      async function fn() {
        updateLikeStatus(!likeStatus)
        const jwtToken = Cookies.get('jwt_token')
        const url = `https://apis.ccbp.in/insta-share/posts/${eachPost.post_id}/like`
        const options = {
          method:"POST",
          headers:{
            "Content-Type":'application/json',
            Authorization: `Bearer ${jwtToken}`
          },
          body:JSON.stringify({like_status:!likeStatus})
        }
        const response = await fetch(url,options)
        const data = await response.json()
        console.log(data)
      }
      fn()
    }

    function navigateToProfile(){
      navigate(`/profile/${eachPost.user_id}`)
    }

  return (
    <div className='border-2 border-gray-200 w-200 m-5 rounded-lg shadow-lg'>
      <div className='flex items-center p-3 cursor-pointer' onClick={navigateToProfile}>
        <img className='h-8 ml-3 mr-4 rounded-4xl ' src={`${eachPost.profile_pic}`}></img>
        <h1>{eachPost.user_name}</h1>
      </div>
      <img className='w-full object-cover' src={`${eachPost.post_details.image_url}`}></img>
      <div className='pl-5 pt-2 pb-2'>
        <div className='flex w-30 justify-between mb-3 mt-2'>
          <svg onClick={likeButn} xmlns="http://www.w3.org/2000/svg" fill={likeStatus?"red":"none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
          </svg>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z" />
          </svg>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z" />
          </svg>
        </div>
        <p className='p-1 font-bold'>{eachPost.likes_count} likes</p>
        <p className='p-1'>{eachPost.post_details.caption}</p>
        <div>
          {eachPost.comments.map((eachComment) => {
            return (
              <div className='flex p-1'>
                <p className='font-bold mr-2'>{eachComment.user_name}</p>
                <p>{eachComment.comment}</p>
              </div>
            )
          })}
        </div>
        <p className='p-1 text-gray-400'>{eachPost.created_at}</p>
      </div>
    </div>
  )
}
