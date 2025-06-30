import Footer from '@/component/Layout/Footer'
import Navbar from '@/component/Layout/Navbar'
import React from 'react'
import Hero from './ui/Hero'
import Opportunities from './ui/Opportunities'
import Steps from './ui/Steps'
import Revolution from './ui/Revolution'
import Skills from './ui/Skills'
import Faq from './ui/Faq'

const Home = () => {
  return (
    <div className='flex flex-col items-center  h-full'>
      <Navbar/>
        <Hero/>
        <Opportunities/>
        <Steps/>
        <Revolution/>
        <Skills/>
        <Faq/>
      <Footer/>
    </div>
  )
}

export default Home