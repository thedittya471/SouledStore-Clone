import React from 'react'
import './menNewCollection.css'
import collectionSlides from '../data/hero-collection-slides.js';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const MenNewCollection = () => {
  return (
    <div className='men-hero-collection'>
      <div className='men-hero-collection-content'>
        <h1>New In: Collections</h1>
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000 }}
          effect="fade"
          loop={true}
          className="heroSwiper">
          {collectionSlides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className='main-hero-content'
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <img src={slide.image} alt={slide.title} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}

export default MenNewCollection
