import React, { useState } from 'react'
import Cardimg from "../assets/cardimg.jpg"
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { popularMovies, topRated, trendingNow } from '../assets/movieData';
import { Link } from 'react-router';

const Cardlist = ({title, data}) => {
    
    return (
        <div className='text-white md:px-4 pb-6'>
            <h2 className='pt-4 pb-5 text-lg font-medium'>{title}</h2>


            <Swiper slidesPerView = {"auto"} spaceBetween={10} className='mySwipper'>
                {data.map((item,index) => (
                <SwiperSlide key = {index} className='max-w-72'>
                    <Link to = {`/movies/${item.id}`}>
                    <img src={item.poster} alt="" className='h-44 w-full object-center object-cover'/>
                    <p className='text-center pt-2'>{item.title}</p>
                    </Link>
                </SwiperSlide>
                ))}
            </Swiper>
        </div>
    )
}

export default Cardlist