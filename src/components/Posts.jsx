import React from 'react'
import Cookies from 'js-cookie'
import { useState,useEffect } from 'react'
import EachPost from './EachPost';
import { PuffLoader } from 'react-spinners';


// https://apis.ccbp.in/insta-share/posts

export default function Posts(props) {

    const {search,trigger} = props

    const [postsArray,setPosts] = useState([]);

    const [loading,setLoading] = useState(true)
 
    function fetchPost(){
        async function fn(){
            const jwtToken = Cookies.get('jwt_token')
            const url =(search?`https://apis.ccbp.in/insta-share/posts?search=${search}`:"https://apis.ccbp.in/insta-share/posts") 
            const options = {
                method:"GET",
                headers:{
                    "Content-Type":'application/json',
                    Authorization: `Bearer ${jwtToken}`
                }
            }
            const res = await fetch(url,options)
            const data = await res.json()
            const postArr = data.posts
            setPosts(postArr)
            setLoading(false)
        }
        fn()
    }
    useEffect(fetchPost,[trigger])


    

  return (
    <>
      {loading?
        <div className='flex flex-col justify-center h-full'>
          <PuffLoader color="#000000" />
        </div>:
        <div>
          <div>
            {postsArray.length != 0?(postsArray.map((eachPost) => {
              return (
                <EachPost key={eachPost.post_id} eachPost={eachPost} />
              )
            })):
            <div>
              <img src='https://res.cloudinary.com/dak7gtph6/image/upload/v1755007326/Group_w7ybgn.png'></img>
            </div>
            }
            
          </div>
        </div>
      }
    </>
    
  )
}
