import React from "react";
import { Card, Footer, Header } from "../Components";
import { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

export const IsHome = ()=>{
  return <div className="mt-5 mb-9 ">
    <div className="border-0 shadow p-8 bg-[#0000ff0f] rounded-xl">
      <h2 className="font-bold text-blue-400 text-[20px] pb-2">Welcom to MovieHunt </h2>
      <p className="pb-4">Movies don’t just entertain us with characters and stories;
they remind us of who we are, who we were, and who we long to be</p>
<div>
 <Link to='movies/upcoming'>
    <button className='text-white bg-blue-500 px-2 py-1 rounded' >Explore Now</button></Link>
</div>
    </div>
   
  </div>
}

export const MovieList = ({ title,apiPath}) => {
  // console.log(`API PATH :${apiPath}`)
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    getMovies();
  }, [apiPath]);
  const getMovies = async () => {
    const key = import.meta.env.VITE_API_KEY;
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${apiPath}?api_key=${key}&language=en-US&page=1`
      );
      const data = await response.json();
      setMovies(data.results);
    } catch (e) {
      console.log("Error fetching movie data" + e);
    }
  };
  console.log(movies);
  return (
    <div className="max-w-[70%] mx-auto ">
      {title === "Your guide to greate movies" ? (<IsHome/>):""}
      <div className="pt-3 pb-3">
        <h2 className="text-red-700 text-[18px] boder-b border-gray-400 shadow pb-1 ">
          {title}
        </h2>
      </div>
      <div className="grid grid-cols-3 place-items-center">
       {
        movies.map((movi)=>(
         <Card movie={movi} key={movi.id}/>
        ))
       }
      </div>
    </div>
  );
};
