import React from 'react'
import { FaStar } from "react-icons/fa";
import {Link} from 'react-router-dom'


export  const Card = ({movie}) => {
  const{id,backdrop_path,title,vote_average,vote_count,overview,
poster_path} = movie;

  const image = `https://image.tmdb.org/t/p/original${poster_path}
`
  return (
    
    <Link to={`/movie/${id}`}  className=' w-[300px] mb-5 shadow-[0_6px_12px_-2px_rgba(0,0,0,0.3)] hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_6px_30px_-2px_rgba(0,0,0,0.3)]'>
      <div>
        <img src={image} alt="" className='w-full h-[300px] object-fill' />
      </div>
      <div className='p-2 px-3'> 
        <h2 className='text-blue-500 text-[16px] font-medium  '>{title}</h2>
        <p className=' line-clamp-2'>{overview} </p>
      </div>
      <div className='flex justify-between'>
      <div className='p-1 px-3 '>
        <Link>
        <button className='text-white bg-blue-500 px-1 py-1 rounded'>Read More</button></Link>
      </div>
      <div className='flex items-center gap-1 p-3'>
        <div className='flex items-center gap-1 '><FaStar color='gold'/> {Number(vote_average.toFixed(1))} |</div>
        <div> {vote_count} Reviews</div>
      </div>
      </div>
    </Link>
    
  )
}


