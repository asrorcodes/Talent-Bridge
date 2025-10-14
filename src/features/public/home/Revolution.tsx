'use client'

import React from 'react'
import Image from 'next/image'
import flash from '@/assets/icons/grayFlash.svg'
import talentBridge from '@/assets/images/talentBridge.png'

const Revolution: React.FC = () => {
	return (
		<div className='flex flex-col items-center w-full py-12 md:py-20 lg:py-[120px] px-4 sm:px-6 lg:px-8'>
			<div className='flex flex-col items-center max-w-[1200px] w-full min-[1500px]:max-w-[1440px]'>
				{/* Badge */}
				<div className='py-2 px-3 sm:py-[6px] sm:px-[12px] rounded-full bg-[#F4F6FC] text-[#364057] text-xs sm:text-sm md:text-[14px] font-[500] flex items-center gap-1 sm:gap-[2px]'>
					<Image
						src={flash}
						alt='flash icon'
						width={14}
						height={14}
						className='w-3 h-3 sm:w-4 sm:h-4'
					/>
					Revolution in Talent bridge
				</div>

				{/* Main Heading */}
				<h2 className='text-2xl sm:text-3xl md:text-4xl lg:text-[48px] leading-8 sm:leading-10 md:leading-[52px] lg:leading-[58px] text-[#282F3D] font-[700] text-center max-w-full sm:max-w-[500px] md:max-w-[600px] lg:max-w-[700px] pt-4 sm:pt-5 lg:pt-[20px]'>
					Connecting{' '}
					<span className='rounded-t-[8px] sm:rounded-t-[12px] bg-red-100 px-1 sm:px-2 md:px-[6px] inline-block mt-1'>
						top talent
					</span>{' '}
					with leading{' '}
					<span className='rounded-[8px] sm:rounded-[12px] bg-red-100 px-1 sm:px-2 md:px-[6px] inline-block mt-1'>
						tech companies
					</span>
				</h2>

				{/* Description */}
				<p className='text-[#282F3D] text-base sm:text-lg md:text-[20px] font-[400] leading-6 sm:leading-7 md:leading-[28px] text-center max-w-full sm:max-w-[500px] md:max-w-[600px] lg:max-w-[700px] pt-4 sm:pt-5 lg:pt-[20px]'>
					Talent bridge bridges the gap between your Talent bridge and top
					global companies. Discover roles that match your expertise and join
					teams where you can thrive.
				</p>

				{/* Image */}
				<div className='pt-8 sm:pt-12 md:pt-16 lg:pt-[80px] max-w-full sm:max-w-[90%] md:max-w-[808px] w-full px-2 sm:px-0'>
					<Image
						src={talentBridge}
						alt='talent bridge illustration'
						className='w-full h-auto'
						priority
					/>
				</div>
			</div>
		</div>
	)
}

export default Revolution
