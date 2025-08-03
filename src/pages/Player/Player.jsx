import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useParams,useNavigate } from 'react-router-dom'

export default function Player() {
  const navigate=useNavigate()
  const {id}=useParams()

  const[videodata,setvideodata]=useState({
    name:"",
    key:"",
    published_at:'',
    type:""
  }
  )
  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlOGVhZmIyMTg3M2FkMmM5MTE1YjkxNzcwZTI1ODE0ZSIsIm5iZiI6MTc1MjMxNTcwOS43NzQwMDAyLCJzdWIiOiI2ODcyMzczZDJkM2FmNzdjOWNjNWI2MzMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.hpTzTM1m9AeKi6xNmiyet1xKS7WnLMw1qfB3EZb2ACk'
  }
};



  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
  .then(res => res.json())
  .then(res => setvideodata(res.results[0]))
  .catch(err => console.error(err));

  },[])
  return (
    <div  className='page-container'>
    <div className='player'>
   <img src={back_arrow_icon} alt="back_arrow_icon" onClick={()=>{
    navigate(-2)
   }} />
   <iframe width='90%' height='90%'
    src={`https://www.youtube.com/embed/${videodata.key}`}
     title='trailer' frameBorder='0' allowFullScreen></iframe>
    
    </div>
     <div className="info">
      <p>{videodata.published_at.slice(0,10)}</p>
      <p>{videodata.name}</p>
      <p>{videodata.type}</p>
     </div>
     </div>
  )
}
