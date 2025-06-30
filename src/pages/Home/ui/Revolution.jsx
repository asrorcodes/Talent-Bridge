import React from 'react'
import flash from '@/assets/icons/grayFlash.svg'
import talentBridge from '@/assets/img/talentBridge.png'


const Revolution = () => {
  return (
    <div className='flex flex-col items-center  w-full py-[120px]'>
        <div className='flex flex-col items-center max-w-[1200px]  w-full min-[1500px]:max-w-[1440px]'>
            <p className='py-[6px] px-[12px] rounded-full bg-[#F4F6FC] text-[#364057] text-[14px] font-[500] flex items-center gap-[2px]'> <img src={flash} alt="" /> Revolution in Talent bridge</p>
            <h2 className='text-[48px] leading-[58px] text-[#282F3D] font-[700] text-center max-w-[700px] pt-[20px]' >Connecting <span className='rounded-t-[12px] bg-red-100 px-[6px]'>top talent</span> with leading <span className='rounded-[12px] bg-red-100 px-[6px]'>tech companies</span></h2>
            <p className='text-[#282F3D] text-[20px] font-[400] leading-[28px] text-center  max-w-[700px] pt-[20px]'>Talent bridge bridges the gap between your Talent bridge and top global companies. Discover roles that match your expertise and join teams where you can thrive.</p>
            <img src={talentBridge} alt="" className='pt-[80px] max-w-[808px]'/>
        </div>
    </div>
  )
}

export default Revolution