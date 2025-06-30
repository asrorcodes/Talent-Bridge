import React from 'react'
import HeroImage from '@/assets/img/heroImage.png'
import people from '@/assets/img/heroPeople.png'
import arrow from '@/assets/icons/whiteArrowRight.svg'
import { Button } from 'antd'


const Hero = () => {
  return (
    <div className='flex flex-col items-center  w-full pt-[151px] pb-[111px]'>
        <div className='flex items-start justify-between max-w-[1200px]  w-full min-[1500px]:max-w-[1440px]'>
            <div className='max-w-[600px] w-full'>
                <p>+1,200 active Recruiters</p>
                <img src={people} alt="" className='w-[226px] pt-[12px]'/>
                <p className='text-[#282F3D] text-[48px] font-[700] leading-[56px]'>Maximize <span className=' px-2 pb-[2px] rounded-[12px] bg-red-100 leading-[24px]'> your potential</span> and grow without limits!</p>
                <p className='text-[#364057] text-[20px] leading-[28px] font-[400] pt-[20px]'><span className='rounded-[8px] px-[6px] py-[2px] bg-green-200'>Specialists, showcase your expertise.</span> Employers, find the right candidate for your projects. Collaborate and achieve success together!</p>
                <div className='flex items-center gap-[12px] pt-[80px]'>
                    <Button
                    className='py-[12px] px-[24px] text-[18px] font-[500] rounded-[14px] h-[52px]'
                        style={{
                            background: "#EBEFFA",
                            color: '#282F3D',
                            border: 'none'
                        }}
                    >
                    Start assessment
                    </Button>
                    <Button className='py-[12px] px-[24px] rounded-[14px] text-[18px] font-[500] h-[52px]'
                        style={{ 
                            background: "#07B012", 
                            color: 'white',
                            boxShadow: `0px 1px 1px -1px #0000002F,
                                    0px 2px 2px -2px #0000002C,
                                    0px 6px 6px -3px #00000026,
                                    0px 20px 20px -4px #00000010`,
                        border: '#07B012'
                                    }}
                        
                    >
                        
                        Find your way
                        <img src={arrow} alt=""  className="animate-bounce-horizontal"
						style={{animation: 'bounceHorizontal 1s infinite'}}
/>
                    </Button>
                </div>
            </div>
            <div>
                <img src={HeroImage} alt="" className='w-[531px]' />
            </div>
        </div>

        <style>
			{`
				@keyframes bounceHorizontal {
					0%, 100% { transform: translateX(0); }
					50% { transform: translateX(6px); }
				}
				.animate-bounce-horizontal {
					animation: bounceHorizontal 1s infinite;
				}
			`}
		</style>

    </div>
  )
}

export default Hero