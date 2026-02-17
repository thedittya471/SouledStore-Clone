import React from 'react'
import './hero.css'
import { Link } from 'react-router-dom'
import Hero1 from '../assets/hero-1.jpg'
import Hero2 from '../assets/hero-2.jpg'

const Hero = () => {
    return (
        <div className='hero'>
            <picture className='hero-img'>
                <source
                    media="(max-width: 768px)"
                    srcSet={Hero2}
                />

                <img
                    src={Hero1}
                    alt="hero image" />
                <div className='hero-overlay'>
                    <Link to="/men" className='hero-link hero-link-left' aria-label="Go to men section" />
                    <Link to="/women" className='hero-link hero-link-right' aria-label="Go to women section" />
                </div>
            </picture>
        </div>
    )
}

export default Hero
