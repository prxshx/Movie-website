import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { BsPeopleFill } from "react-icons/bs";

export const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) getMovieDetails();
  }, [id]);

  const getMovieDetails = async () => {
    try {
      const key = import.meta.env.VITE_API_KEY;
      const res = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${key}`);
      const data = await res.json();
      setMovie(data);
    } catch (e) {
      console.error("Error fetching movie details:", e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
   <div className="w-[70%] mx-auto">
    <h2 className="text-red-500  text-[18px] shadow  my-3">{movie.title}</h2>
<div className="flex gap-10">
<div>
  <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} className="h-[500px] w-[750px]" alt="" />
</div>
<div>
  <h2 className="text-2xl font-semibold text-blue-500 ">{movie.title}</h2>
  <p className="pt-2 pb-4">{movie.overview}</p>
  {movie.genres ? <p className="flex gap-2 items-center ">
    {movie.genres.map((data)=>(
  <span className="px-2 py-1 font-semibold text-white bg-red-600 rounded-xl " key={data.key}>{data.name}</span>
    ))}
  </p> : ""}

<div className="flex gap-2 pt-4 mb-2">
  <p className="flex items-center "><FaStar color="gold"/> {movie.vote_average} |</p>
  <p className="flex items-center"><BsPeopleFill color="green" /> {movie.vote_count} Reviews</p>
</div>

{/* <table className="border ">
  <tbody className="">
    <tr className="border">
      <th>Release Date</th>
      <td>{movie.release_date}</td>
    </tr>
    <tr className="border">
      <th> Revenue</th>
      <td>{movie.revenue}</td>
    </tr>
    <tr className="border">
      <th>Run Time</th>
      <td>{movie.runtime}</td>
    </tr>
    <tr className="border">
      <th>Budget</th>
      <td>{movie.budget}</td>
    </tr>
  </tbody>
</table> */}
<table className="min-w-[300px] border border-gray-300 rounded-lg overflow-hidden shadow-md ">
  <tbody>
    <tr className="border-b border-gray-300 bg-gray-100">
      <th className="px-4 py-2 text-left font-semibold text-gray-700 w-40">
        Release Date
      </th>
      <td className="px-4 py-2 text-gray-600">{movie.release_date}</td>
    </tr>
    <tr className="border-b border-gray-200">
      <th className="px-4 py-2 text-left font-semibold text-gray-700">
        Revenue
      </th>
      <td className="px-4 py-2 text-gray-600">
        ${movie.revenue?.toLocaleString()}
      </td>
    </tr>
    <tr className="border-b border-gray-200 bg-gray-100">
      <th className="px-4 py-2 text-left font-semibold text-gray-700">
        Run Time
      </th>
      <td className="px-4 py-2 text-gray-600">{movie.runtime} min</td>
    </tr>
    <tr>
      <th className="px-4 py-2 text-left font-semibold text-gray-700">
        Budget
      </th>
      <td className="px-4 py-2 text-gray-600">
        ${movie.budget?.toLocaleString()}
      </td>
    </tr>
  </tbody>
</table>
<button className="mt-5">
  <a className="bg-yellow-400 px-2 py-2 rounded font-semibold text-[14px] ml-1" href={`https://www.imdb.com/title/${movie.imdb_id}
`}>View in IMDB</a>
</button>
</div>
</div>

   </div>
  );
};
