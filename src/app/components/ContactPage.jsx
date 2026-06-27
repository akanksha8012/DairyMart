import React from 'react'
import Image from 'next/image'
import ContactQueries from './contactpage/ContactQueries'
import StoreLocations from './contactpage/StoreLocations'
import RetailPartnersSlider from './contactpage/RetailPartnersSlider'

const ContactPage = () => {
  return (
    <>
    
   <div className="relative max-w-7xl mx-auto mt-20">
  <Image
    src="/contactbg.png"
    width={1440}
    height={109}
    alt="Contact background"
    className="w-full h-auto"
  />

<h1 className="sm:text-5xl   md:text-9xl max-h-30 font-extrabold bg-clip-text text-center absolute bottom-18 left-1/2 -translate-x-1/2 text-nowrap text-transparent bg-linear-to-b from-white via-white to-transparent font-heading font-extrabold">
  Stay in Touch
</h1>

</div>
<StoreLocations/>
<ContactQueries/>
<RetailPartnersSlider/>
</>
  )
}

export default ContactPage
