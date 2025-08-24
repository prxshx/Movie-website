import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Card } from "../Components";

export const Searched = ({ title }) => {
  const { search } = useLocation();
  const query = new URLSearchParams(search).get("query");
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    if (query) getMovies();
  }, [query]);

  const getMovies = async () => {
    const key = import.meta.env.VITE_API_KEY;
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=${key}&query=${query}`
      );
      const data = await response.json();
      setMovies(data.results);
    } catch (e) {
      console.log("Error fetching movie data: " + e);
    }
  };

  return (
    <div className="max-w-[70%] mx-auto">
      <div className="pt-3 pb-3">
        <h2 className="text-red-700 text-[18px] border-b border-gray-400 shadow pb-1">
          {title}
        </h2>
      </div>
      <div className="grid grid-cols-3 place-items-center gap-4">
        {movies.map((movi) => (
          <Card movie={movi} key={movi.id} />
        ))}
      </div>
    </div>
  );
};
