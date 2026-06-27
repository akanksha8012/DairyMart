import React from 'react'
import HeroSection from './homepage/HeroSection'
import SlidingBar from './homepage/SlidingBar'
import ShopSection from './homepage/ShopSection'
import DairyCategory from './homepage/DairyCategory'
import Customersection from './homepage/Customersection'
import GallerySection from './homepage/GallerySection'
import ContactSection from './ContactSection'


const HomePage = () => {
  return (
    <div>
    <HeroSection/>
    <SlidingBar/>
    <ShopSection/>
    <DairyCategory/>
    <Customersection/>
    <GallerySection/>
    <ContactSection/>

    </div>
  )
}

export default HomePage
