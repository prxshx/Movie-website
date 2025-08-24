import React from 'react'
import {Routes, Route} from 'react-router-dom'
import { MovieList,MovieDetail,Searched } from '../Pages'

const AllRoutes = () => {
  return (
    <div>
      <Routes>
        <Route  path='/' element={<MovieList title ="Your guide to greate movies" apiPath="now_playing" />} />
        <Route path='movies/popular' element={<MovieList title="Popular Movies" apiPath="popular"/>}/>
        <Route path='movies/top' element={<MovieList title="Top rated movies" apiPath="top_rated"/>}/>
        <Route path='movies/upcoming' element={<MovieList title="Upcoming Movies" apiPath="upcoming"/>}/>
        <Route path='movie/search' element={<Searched title = "Searched movie" />}/>
        {/* <Route path='movie/id:id' element={<MovieDetail/>}/> */}
        <Route path='/movie/:id' element={<MovieDetail />} />

      </Routes>
    </div>
  )
}


export default AllRoutes
