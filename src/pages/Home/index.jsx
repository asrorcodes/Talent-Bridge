import Footer from '@/component/Layout/Footer'
import Navbar from '@/component/Layout/Navbar'
import React from 'react'
import Hero from './ui/Hero'

const Home = () => {
  return (
    <div className='flex flex-col items-center h-screen justify-between'>
      <Navbar/>
        <Hero/>
      <Footer/>
    </div>
  )
}

export default Home