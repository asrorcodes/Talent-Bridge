'use client'

import React from 'react'
import Image from 'next/image'
import step1 from '@/assets/icons/step1.svg'
import step2 from '@/assets/icons/step2.svg'
import step3 from '@/assets/icons/step3.svg'
import step4 from '@/assets/icons/step4.svg'

const Steps: React.FC = () => {
	const steps = [
		{
			icon: step1,
			title: 'Registration',
			desc: 'Sign up and connect your LinkedIn to bring in your experience seamlessly.',
		},
		{
			icon: step2,
			title: 'Build your CV',
			desc: 'Create a professional CV using our customizable templates in minutes.',
		},
		{
			icon: step3,
			title: 'Pass assessments',
			desc: 'Complete skill assessments to verify your expertise and boost credibility.',
		},
		{
			icon: step4,
			title: 'Just wait for Recruiters',
			desc: 'No need to search—let jobs find you based on your verified skills.',
		},
	]

	return (
		<div className='flex flex-col items-center w-full py-12 md:py-20 lg:py-[120px] bg-[#F4F6FC] px-4 sm:px-6 lg:px-8'>
			<div className='flex flex-col items-center max-w-[1200px] w-full min-[1500px]:max-w-[1440px]'>
				<h2 className='text-[#282F3D] text-3xl sm:text-4xl md:text-5xl lg:text-[48px] leading-tight sm:leading-[48px] lg:leading-[56px] font-[700] text-center'>
					How it works
				</h2>

				<p className='text-[#364057] text-base sm:text-lg md:text-[20px] font-[400] leading-relaxed sm:leading-[28px] pt-4 sm:pt-5 md:pt-[20px] text-center max-w-[90%] sm:max-w-[500px] md:max-w-[600px]'>
					Bridging talent with leading companies, HR professionals, and career
					opportunities.
				</p>

				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-[32px] pt-12 sm:pt-16 md:pt-20 lg:pt-[80px] w-full max-w-[90%] sm:max-w-[95%]'>
					{steps.map((item, index) => (
						<div
							key={index}
							className='flex flex-col items-center w-full min-h-[180px] sm:min-h-[200px] text-center p-4 sm:p-0'
						>
							<div className='w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 flex items-center justify-center'>
								<Image
									src={item.icon}
									alt={item.title}
									className='w-full h-auto'
								/>
							</div>
							<p className='text-[#282F3D] text-lg sm:text-xl md:text-[22px] leading-tight sm:leading-[26px] md:leading-[28px] font-[600] pt-3 sm:pt-4 md:pt-[18px]'>
								{item.title}
							</p>
							<p className='text-[#697696] text-sm sm:text-[14px] font-[400] leading-relaxed sm:leading-[20px] pt-3 sm:pt-4 md:pt-[16px]'>
								{item.desc}
							</p>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default Steps
