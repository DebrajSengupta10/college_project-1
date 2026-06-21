import React from 'react'
import './Home.css'
import Hero from '../component/Hero'
import Service from '../component/Service'
import Destination from '../component/Destination'
import Testimonials from '../component/Testimonials'
import WhyChooseUs from '../component/WhyChooseUs'

const Home = () => {
  return (
    <div>
        <Hero/>
        <Destination/>
        <Service/>
        <Testimonials/>
        <WhyChooseUs/>
    </div>
  )
}

export default Home