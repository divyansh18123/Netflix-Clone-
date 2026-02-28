import React from 'react'
import Hero from '../components/Hero'
import Cardlist from '../components/Cardlist'
import Footer from '../components/Footer'
import { popularMovies, topRated, trendingNow } from '../assets/movieData';

const Homepage = () => {
  return (
    <div>
    <div className='p-5'>
      <Hero/>
      <Cardlist title = "Now Playing" data = {popularMovies}/>
      <Cardlist title = "Top Rated" data = {topRated}/>
      <Cardlist title = "Popular" data = {trendingNow}/>
      
    </div>
    <Footer/>
    </div>
  )
}

export default Homepage
