import React from 'react'
import Hero from '../components/Hero'
import FeaturedDestination from '../components/FeaturedDestination'
import Exclusiveoffers from '../components/Exclusiveoffers'
import Testimonials from '../components/Testimonials'
import NewsLetter from '../components/NewsLetter'
import About from './About'

const Home = () => {
  return (
    <div>
       <Hero/>
       <FeaturedDestination/>
       <Exclusiveoffers/>
       <Testimonials/>
       <NewsLetter/>
       <About/>
       
      
      
    </div>
  )
}

export default Home
