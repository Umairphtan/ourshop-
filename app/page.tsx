import React from 'react'
import HeroSection from './components/hero'
// import FeaturedCategories from './components/category'
import WhyChooseUs from './components/whychose'
import MostSelling from './components/apicard'
import FeaturedCategories from './categories/page'



// import 

function page() {
  return (
    <div>
      <HeroSection></HeroSection>
      <FeaturedCategories></FeaturedCategories>
      {/* <SecondaryHero></SecondaryHero> */}

      <MostSelling></MostSelling>
      <WhyChooseUs></WhyChooseUs>


    </div>
  )
}

export default page