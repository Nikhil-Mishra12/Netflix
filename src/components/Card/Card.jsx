import React, { useEffect, useRef, useState } from 'react'
import './Card.css'
import cards_data from "../../assets/cards/Cards_data"
import { Link, useNavigate } from 'react-router-dom'




export default function Card({title,category}) {

  
  const cardsRef=useRef()
  const [data,setdata]=useState([])

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlOGVhZmIyMTg3M2FkMmM5MTE1YjkxNzcwZTI1ODE0ZSIsIm5iZiI6MTc1MjMxNTcwOS43NzQwMDAyLCJzdWIiOiI2ODcyMzczZDJkM2FmNzdjOWNjNWI2MzMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.hpTzTM1m9AeKi6xNmiyet1xKS7WnLMw1qfB3EZb2ACk'
  }
};


  const handleWheel=(event)=>{
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  }
  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setdata(res.results))
  .catch(err => console.error(err));
cardsRef.current.addEventListener('wheel',handleWheel)
  },[])

  return (
    <div className='Title'>
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="cardlist" ref={cardsRef}>
        {
          data.map((card,index)=>{
            return <Link to={`/player/${card.id}`} className='card' key={index} >
              <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="movie-img" />
              <p>{card.original_title}</p>
               </Link>
          })
        }
      </div>
    </div>
  )
}
