import React from 'react'
import step1 from '@/assets/icons/step1.svg'
import step2 from '@/assets/icons/step2.svg'
import step3 from '@/assets/icons/step3.svg'
import step4 from '@/assets/icons/step4.svg'

const Steps = () => {

    const steps = [
        {
            icon: step1,
            title : 'Registration',
            desc : 'Sign up and connect your LinkedIn to bring in your experience seamlessly.',
        },
        {
            icon: step2,
            title : 'Build your CV',
            desc : 'Create a professional CV using our customizable templates in minutes.',
        },
        {
            icon: step3,
            title : 'Pass assessments',
            desc : 'Complete skill assessments to verify your expertise and boost credibility.',
        },
        {
            icon: step4,
            title : 'Just wait for Recruiters',
            desc : 'No need to search—let jobs find you based on your verified skills.',
        },
    ]

  return (
    <div className='flex flex-col items-center  w-full py-[120px] bg-[#F4F6FC]'>
        <div className='flex flex-col items-center max-w-[1200px]  w-full min-[1500px]:max-w-[1440px]'>
            <h2 className='text-[#282F3D] text-[48px] leading-[56px] font-[700]'>How it works</h2>
            <p className='text-[#364057] text-[20px] font-[400] leading-[28px] pt-[20px] text-center max-w-[600px]'>Bridging talent with leading companies, HR professionals, and career opportunities.</p>
            <div className='flex items-center gap-[32px] w-full justify-center pt-[80px]'>
                {steps.map((item, index) => (
                    <div key={index} className='flex flex-col items-center max-w-[276px] w-full h-[180px]'>
                        <img src={item.icon} alt="" />
                        <p className='text-[#282F3D] text-[22px] leading-[28px] font-[600] pt-[18px]'>{item.title}</p>
                        <p className='text-[#697696] text-[14px] font-[400] leading-[20px] text-center pt-[16px]'>{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Steps