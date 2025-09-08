'use client'

import React from 'react'
import Image from 'next/image'
import HeroImage from '@/assets/images/heroImage.png'
import people from '@/assets/images/heroPeople.png'
import arrow from '@/assets/icons/whiteArrowRight.svg'
import Link from 'next/link'

const Hero: React.FC = () => {
	return (
		<div className='flex flex-col items-center w-full pt-[151px] pb-[111px]'>
			<div className='flex items-start justify-between max-w-[1200px] w-full min-[1500px]:max-w-[1440px]'>
				<div className='max-w-[600px] w-full'>
					<p className='text-[16px] font-medium text-gray-600'>
						+1,200 active Recruiters
					</p>
					<Image src={people} alt='People' className='w-[226px] pt-[12px]' />

					<p className='text-[#282F3D] text-[48px] font-bold leading-[56px]'>
						Maximize{' '}
						<span className='px-2 pb-[2px] rounded-[12px] bg-red-100 leading-[24px]'>
							your potential
						</span>{' '}
						and grow without limits!
					</p>

					<p className='text-[#364057] text-[20px] leading-[28px] font-normal pt-[20px]'>
						<span className='rounded-[8px] px-[6px] py-[2px] bg-green-200'>
							Specialists, showcase your expertise.
						</span>{' '}
						Employers, find the right candidate for your projects. Collaborate
						and achieve success together!
					</p>

					<div className='flex items-center gap-[12px] pt-[80px]'>
						<button className='py-3 px-6 text-[18px] font-medium rounded-[14px] h-[52px] bg-[#EBEFFA] text-[#282F3D]'>
							Start assessment
						</button>
						<Link
							href='/hr/dashboard'
							className='flex items-center gap-2 py-3 px-6 text-[18px] font-medium rounded-[14px] h-[52px] bg-[#07B012] text-white shadow-lg'
						>
							Find talent
							<Image
								src={arrow}
								alt='arrow'
								className='animate-bounce-horizontal'
								style={{ animation: 'bounceHorizontal 1s infinite' }}
							/>
						</Link>
					</div>
				</div>

				<div>
					<Image src={HeroImage} alt='Hero' className='w-[531px]' />
				</div>
			</div>

			<style jsx>{`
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
