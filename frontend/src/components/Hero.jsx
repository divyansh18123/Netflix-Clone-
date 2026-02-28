import React, { useState } from 'react'
// import HeroBG2 from "../assets/herobg2.jpg"
import { Bookmark, Play } from 'lucide-react'
import { upcomingMovies } from '../assets/movieData'
import { Link } from 'react-router'

const Hero = () => {
    const randomInt = Math.floor(Math.random() * upcomingMovies.length)
    const [movie, setMovie] = useState(upcomingMovies[randomInt]);
    // setTimeout(() => {
    //     setMovie()
    // }, 5000);


    return (
        <div className='relative'>
        <img src={movie.poster} alt="" className='w-full rounded-2xl h-[480px] object-center object-cover'/>
        <div className='absolute flex space-x-2 md:space-x-4 bottom-3 left-4 md:bottom-4 md:left-10 font-medium'>
            <button className="flex gap-1 justify-center items-center bg-white hover:bg-red-100 text-red-500 py-3 px-4 rounded-full cursor-pointer text-sm md:text-base"> 
                <Bookmark className='w-4 h-5 md:w-5 '/> 
                Save for Later
            </button>
            <Link to={`/movies/${movie.id}`}>
            <button className="flex gap-1 justify-center items-center bg-white hover:bg-red-100 text-red-500 py-3 px-4 rounded-full cursor-pointer text-sm md:text-base">
                <Play className='w-4 h-5 md:w-5'/> Watch Now 
            </button>
            </Link>
        </div>
        </div>
)
}

export default Hero