import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router';
import { topRated, popularMovies, upcomingMovies, trendingNow } from '../assets/movieData';
import { Play, Star } from 'lucide-react';


const Moviepage = () => {
    const { id } = useParams();
    const [movie_recom, setMovie_recom] = useState([]);

    function get_movie_from_id(id) {
        let movie_var = topRated.find(obj => obj.id == id);
        if (!movie_var) {
            movie_var = popularMovies.find(obj => obj.id == id);
            if (!movie_var) {
                movie_var = upcomingMovies.find(obj => obj.id == id);
                if (!movie_var) {
                    movie_var = trendingNow.find(obj => obj.id == id);
                }
            }
        }
        return movie_var
    }
    
    const movie = get_movie_from_id(id)

    useEffect(() => {
       if (!movie) return;

       setMovie_recom(movie.recom.map(item => get_movie_from_id(item)))

    }, [id]);

    

    if (!movie) {
        return (
            <div className='flex justify-center items-center h-screen'>
                <span className='text-red-500 text-xl'>Invalid Page</span>
            </div>
        )
    }
    
    return (
        <div className='min-h-screen bg-black text-white'>
            <div className='relative h-[60vh] flex items-end' style={{
                backgroundImage: `url(${movie.poster})`,
                backgroundSize: "cover",
                backgroundPosition: "center"
            }}>
                <div className='absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent'></div>

                <div className='relative z-10 flex items-end p-8 gap-8'>
                    <img src={movie.poster} className='rounded-lg shadow-lg w-48 hidden md:block' />

                    <div>
                        <h1 className='text-4xl font-bold mb-2'>{movie.title}</h1>
                        <div className='flex items-center gap-4 mb-2'>
                            <span className='flex gap-1'><Star /> {movie.rating}</span>
                            <span>{movie.release_date.substring(0,4)}</span>
                            <span>{movie.duration} mins</span>
                        </div>
                        <div className='max-w-2xl text-gray-200'>{movie.interesting_description}</div>
                        <Link to = {movie.trailer}>
                            <button className="flex gap-1 justify-center items-center bg-white hover:bg-red-100 text-red-500 py-3 px-4 rounded-full cursor-pointer text-sm md:text-base mt-2 md:mt-4">
                                <Play className='w-4 h-5 md:w-5' /> Watch Now
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

            <div className='p-8'>
                <h2 className='font-semibold mb-4 text-2xl'>Details</h2>
                <div className='flex flex-col bg-gray-800 rounded-lg p-6 md:flex-row shadow-lg'>
                    <div className='flex flex-col gap-8'>
                        <div>
                            <ul>
                                <li className='font-semibold text-white'><span >Status:  </span>
                                    <span className='ml-2'>{movie.status}</span>
                                </li>
                                <li className='font-semibold text-white'><span >Release Date:  </span>
                                    <span className='ml-2'>{movie.release_date}</span>
                                </li>
                                <li className='font-semibold text-white'>
                                    <span>Original Language: </span>
                                    <span className='ml-2'>{movie.original_language}</span>
                                </li>
                                <li className='font-semibold text-white'>
                                    <span>Budget: </span>
                                    <span className='ml-2'>{movie.budget}</span>
                                </li>
                                <li className='font-semibold text-white'>
                                    <span>Revenue: </span>
                                    <span className='ml-2'>{movie.revenue}</span>
                                </li>
                                <li className='font-semibold text-white max-w-4xl mt-2'>
                                    <span>{movie.overview}</span>
                                </li>

                            </ul>
                        </div>
                    </div>
                    <div className='flex-1 flex-col gap-8 md:text-right'>
                        <ul>
                            <li className='font-semibold text-gray-400 md:text-xl'>Director</li>
                            <li className='italic font-semibold md:text-lg text-gray-400'>{movie.director}</li>
                        </ul>
                    </div>
                </div>
            </div>
            
            
                {movie.recom.length > 0 && (
                    <div className='pl-8 pr-8 pb-8 -pt-2'>
                        <h2 className='text-2xl font-semibold mb-4'>You might also like...</h2>
                        <div className='grid grid-cols-2 md:grid-cols-5 gap-4'>
                            
                            {movie_recom.map((movie_in_recom) => (
                                <div key = {movie_in_recom.id} className='rounded-lg bg-gray-800 overflow-hidden hover:scale-105 transition'>
                                    <Link to = {`/movies/${movie_in_recom.id}`}>
                                        <img src={movie_in_recom.poster} alt="" className='w-full h-48 object-cover'/>
                                        <div className='p-2'>
                                            <h3 className='text-sm font-semibold text-center'>{movie_in_recom.title}</h3>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
        </div>
    )
}
export default Moviepage;