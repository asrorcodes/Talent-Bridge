import React from 'react'
import flash from '@/assets/icons/grayFlash.svg'
import globe from '@/assets/img/globe.png'
import talent1 from '@/assets/img/talent1.png'	
import talent2 from '@/assets/img/talent2.png'	
import checkmark from '@/assets/icons/checkmark.svg'
import grayStar from '@/assets/icons/grayStar.svg'
import { Button } from 'antd'

const Skills = () => {
    const talents = [
        {
            id: 1,
            image : talent1,
            name  :"Maxim Spiridonov",
            experience: " Over 10 years",
            text : "Serial entrepreneur, strategist and visionary. Created billion-dollar…"
        },
        {
            id: 1,
            image : talent2,
            name  :"Maxim Spiridonov",
            experience: " Over 10 years",
            text : "Serial entrepreneur, strategist and visionary. Created billion-dollar…"
        },
        {
            id: 1,
            image : talent2,
            name  :"Maxim Spiridonov",
            experience: " Over 10 years",
            text : "Serial entrepreneur, strategist and visionary. Created billion-dollar…"
        },
        {
            id: 1,
            image : talent2,
            name  :"Maxim Spiridonov",
            experience: " Over 10 years",
            text : "Serial entrepreneur, strategist and visionary. Created billion-dollar…"
        },
        {
            id: 1,
            image : talent1,
            name  :"Maxim Spiridonov",
            experience: " Over 10 years",
            text : "Serial entrepreneur, strategist and visionary. Created billion-dollar…"
        },
        {
            id: 1,
            image : talent1,
            name  :"Maxim Spiridonov",
            experience: " Over 10 years",
            text : "Serial entrepreneur, strategist and visionary. Created billion-dollar…"
        },
        {
            id: 1,
            image : talent1,
            name  :"Maxim Spiridonov",
            experience: " Over 10 years",
            text : "Serial entrepreneur, strategist and visionary. Created billion-dollar…"
        },
        {
            id: 1,
            image : talent2,
            name  :"Maxim Spiridonov",
            experience: " Over 10 years",
            text : "Serial entrepreneur, strategist and visionary. Created billion-dollar…"
        },
        {
            id: 1,
            image : talent2,
            name  :"Maxim Spiridonov",
            experience: " Over 10 years",
            text : "Serial entrepreneur, strategist and visionary. Created billion-dollar…"
        },
        {
            id: 1,
            image : talent2,
            name  :"Maxim Spiridonov",
            experience: " Over 10 years",
            text : "Serial entrepreneur, strategist and visionary. Created billion-dollar…"
        },
        {
            id: 1,
            image : talent1,
            name  :"Maxim Spiridonov",
            experience: " Over 10 years",
            text : "Serial entrepreneur, strategist and visionary. Created billion-dollar…"
        },
        {
            id: 1,
            image : talent1,
            name  :"Maxim Spiridonov",
            experience: " Over 10 years",
            text : "Serial entrepreneur, strategist and visionary. Created billion-dollar…"
        },
    ]

  return (
    <div className='flex flex-col items-center  w-full py-[111px] bg-[#040C28] relative'>
        <div className='flex flex-col items-center max-w-[1200px]  w-full min-[1500px]:max-w-[1440px] relative z-50'>
            <p className='py-[6px] px-[12px] rounded-full bg-[#F4F6FC] text-[#364057] text-[14px] font-[500] flex items-center gap-[2px]'> <img src={flash} alt="" /> Revolution in Talent bridge</p>
            <h2 className='text-white text-[48px] font-[700] leading-[56px] pt-[20px] max-w-[700px] text-center'>Discover top career opportunities</h2>
            <p className='text-[#FFFFFF99] text-[20px] font-[400] leading-[28px] max-w-[600px] text-center pt-[20px]'>Explore roles that match your skills and advance your career today.</p>
            <div className='flex flex-col items-center w-full'>
                <section className="marquee">
                    <div className="marquee-wrapper">
                        <div className="marquee-group">
                            {talents.map((item) => (
                              <div key={item.id} className='p-[17px] bg-white rounded-[16px] max-w-[298px] w-full h-[412px]'>
                                    <img src={item.image} alt="" className='rounded-[10px]'  style={{boxShadow: '0px 0px 0px 1px #CCD2E366 inset'}}/>
                                    <div className='pt-[10px]'>
                                        <p className='text-[#282F3D] text-[16px] leading-[26px] font-[600] flex items-center gap-1'>{item.name} <img src={checkmark} alt="" /></p>
                                        <p className='text-[#697696] text-[14px] font-[400] leading-[20px] flex items-center gap-[6px] pt-[10px]'><img src={grayStar}/> Experience: {item.experience}</p>
                                        <p className='text-[#364057] text-[14px] font-[400] leading-[20px] pt-[10px]'>{item.text}</p>
                                    </div>
                              </div>    
                            ))}
                        </div>
                    </div>
                </section>

                <Button className='py-[12px] px-[24px] rounded-[14px] mt-[80px] h-[52px] text-[#282F3D] text-[18px] font-[500]'> 
                    Become a talent
                </Button>
            </div>
        </div>
        <img src={globe} alt="" className='absolute'/>
    </div>
  )
}

export default Skills