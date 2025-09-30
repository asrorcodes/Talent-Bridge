'use client'

import React from 'react'
import Image from 'next/image'
import HeroImage from '@/assets/images/heroImage.png'
import people from '@/assets/images/heroPeople.png'
import arrow from '@/assets/icons/whiteArrowRight.svg'
import Link from 'next/link'

const Hero: React.FC = () => {
	return (
		<div className='flex flex-col items-center w-full pt-20 pb-16 lg:pt-[151px] lg:pb-[111px] px-4 sm:px-6 lg:px-8'>
			<div className='flex flex-col lg:flex-row items-start justify-between w-full max-w-[1200px] xl:max-w-[1440px] gap-12 lg:gap-8'>
				{/* Text Content - Top on mobile, left on desktop */}
				<div className='flex flex-col w-full lg:max-w-[600px] order-1'>
					<p className='text-base sm:text-[16px] font-medium text-gray-600 text-left'>
						+1,200 active Recruiters
					</p>
					<div className='flex justify-start'>
						<Image
							src={people}
							alt='People'
							className='w-40 sm:w-[226px] pt-3'
						/>
					</div>

					<h1 className='text-3xl sm:text-4xl lg:text-5xl xl:text-[48px] font-bold text-[#282F3D] leading-tight sm:leading-[1.2] lg:leading-[56px] mt-4 text-left'>
						Maximize{' '}
						<span className='px-2 pb-1 rounded-[12px] bg-red-100 inline-block'>
							your potential
						</span>{' '}
						and grow without limits!
					</h1>

					<p className='text-base sm:text-lg lg:text-[20px] text-[#364057] leading-relaxed lg:leading-[28px] font-normal pt-5 text-left'>
						<span className='rounded-[8px] px-2 py-1 bg-green-200 inline-block'>
							Specialists, showcase your expertise.
						</span>{' '}
						Employers, find the right candidate for your projects. Collaborate
						and achieve success together!
					</p>

					<div className='flex flex-col sm:flex-row items-center gap-3 sm:gap-[12px] pt-12 lg:pt-[80px] justify-start'>
						<button className='w-full sm:w-auto py-3 px-6 text-base sm:text-[18px] font-medium rounded-[14px] h-12 sm:h-[52px] bg-[#EBEFFA] text-[#282F3D] hover:bg-[#DFE4F5] transition-colors'>
							Start assessment
						</button>
						<Link
							href='/hr/dashboard'
							className='flex items-center justify-center gap-2 w-full sm:w-auto py-3 px-6 text-base sm:text-[18px] font-medium rounded-[14px] h-12 sm:h-[52px] bg-[#07B012] text-white shadow-lg hover:bg-[#069A10] transition-colors'
						>
							Find talent
							<Image
								src={arrow}
								alt='arrow'
								className='animate-bounce-horizontal'
							/>
						</Link>
					</div>
				</div>

				{/* Hero Image - Below on mobile, right on desktop */}
				<div className='order-2 lg:order-2 w-full lg:w-auto flex justify-center lg:justify-end'>
					<Image
						src={HeroImage}
						alt='Hero'
						className='w-full max-w-md sm:max-w-lg lg:w-[400px] xl:w-[531px]'
						priority
					/>
				</div>
			</div>

			<style jsx global>{`
				@keyframes bounceHorizontal {
					0%,
					100% {
						transform: translateX(0);
					}
					50% {
						transform: translateX(6px);
					}
				}
				.animate-bounce-horizontal {
					animation: bounceHorizontal 1s infinite;
				}
			`}</style>
		</div>
	)
}

export default Hero
