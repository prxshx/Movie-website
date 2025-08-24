import React, { useState } from 'react'
import { Link,NavLink, useNavigate } from 'react-router-dom'
import { BiMoviePlay } from "react-icons/bi";
export const Header = () => {
  const[searched,setSearched] = useState("")
  const nav = useNavigate()
function navigate(e){
e.preventDefault()
nav(`/movie/search?query=${searched}`);
setSearched("")
}
  return (
    <div className='sticky top-0 z-10'>
      <div>
        <nav className='bg-blue-400 flex items-center text-white py-3 w-full justify-between '>
          <div className=' flex items-center pl-3 '>
            <BiMoviePlay size={30} color='white'/>
            <Link className='text-2xl text-white' to="/">MovieHunt </Link>
          </div>
          <div className='flex justify-between items-center w-full px-10'>
            <div className='flex gap-5'>
              <NavLink to='/' >Home</NavLink>
            <NavLink to={'movies/top'} >Top Rated</NavLink>
            <NavLink to='/movies/popular' >Popular</NavLink>
            <NavLink to='/movies/upcoming' >Upcoming</NavLink>
            </div>
            <form onSubmit={navigate}>
              <div>
                <input value={searched} onChange={((e)=>{setSearched(e.target.value)})} type="search" placeholder='Enter a movie name' className='outline-0 border-0 px-6 py-1 rounded-2xl bg-white text-black'/>
              </div>
            </form>
          </div>
        </nav>
      </div>
    </div>
  )
}


