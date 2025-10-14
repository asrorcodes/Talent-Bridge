'use client'

import React from 'react'
import Image from 'next/image'
import flash from '@/assets/icons/grayFlash.svg'
import icon1 from '@/assets/icons/talents.svg'
import icon2 from '@/assets/icons/connections.svg'
import icon3 from '@/assets/icons/platforms.svg'
import person1 from '@/assets/icons/person1.svg'
import bookmark from '@/assets/icons/bookmark.svg'

const Opportunities: React.FC = () => {
	const opportunity = [
		{ id: 1, icon: icon1, title: 'Active Talents', desc: '5.000+' },
		{ id: 2, icon: icon2, title: 'Connections in 2024', desc: '400.000+' },
		{ id: 3, icon: icon3, title: 'Hiring Platforms', desc: '20+' },
	]

	const feedbacks = Array.from({ length: 8 }, (_, i) => ({
		id: i + 1,
		name: 'Ibrahim',
		position: 'Mobile Developer',
		feedback:
			'After months of struggling on freelance platforms, this site got me noticed. I’m now working with a great team thanks to a verified HR match.',
		icon: person1,
	}))

	return (
		<div className='flex flex-col items-center w-full py-16 lg:py-[120px] px-4 sm:px-6 lg:px-8'>
			<div className='flex flex-col items-center max-w-[1200px] w-full xl:max-w-[1440px]'>
				{/* Badge */}
				<div className='py-1.5 px-3 sm:py-[6px] sm:px-[12px] rounded-full bg-[#F4F6FC] text-[#364057] text-xs sm:text-sm font-medium flex items-center gap-1'>
					<Image
						src={flash}
						alt='flash'
						width={14}
						height={14}
						className='w-3 h-3 sm:w-4 sm:h-4'
					/>
					IT Skills in numbers
				</div>

				{/* Main Heading */}
				<h2 className='text-2xl sm:text-3xl lg:text-4xl xl:text-[48px] leading-8 sm:leading-10 lg:leading-[58px] text-[#282F3D] font-bold text-center max-w-full lg:max-w-[700px] pt-4 sm:pt-5'>
					Helping talents grow —{' '}
					<span className='rounded-lg sm:rounded-[12px] bg-[#D4E4FF] px-1.5 sm:px-[6px] inline-block'>
						without compromise
					</span>{' '}
					or risk
				</h2>

				{/* Description */}
				<p className='text-sm sm:text-base lg:text-lg xl:text-[20px] text-[#364057] leading-6 sm:leading-7 lg:leading-[28px] font-normal pt-3 sm:pt-4 lg:pt-5 text-center max-w-full lg:max-w-[700px]'>
					We help talented professionals connect with real opportunities —
					safely, legally, and without compromise.
				</p>

				{/* Stats Cards */}
				<div className='flex flex-col lg:flex-row items-center justify-center gap-4 sm:gap-6 lg:gap-8 w-full pt-12 lg:pt-16 xl:pt-[80px]'>
					{opportunity.map(item => (
						<div
							key={item.id}
							className='p-6 sm:p-8 lg:p-[40px] rounded-2xl lg:rounded-[24px] bg-gradient-to-b from-[#525970] to-[#40465A] w-full max-w-sm sm:max-w-md lg:max-w-[378px] xl:max-w-[450px] h-64 sm:h-72 lg:h-[314px] xl:h-[350px] flex flex-col justify-between'
						>
							<Image
								src={item.icon}
								alt={item.title}
								className='w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 mb-2 sm:mb-4'
							/>
							<p className='text-white text-lg sm:text-xl lg:text-[24px] font-semibold py-3 sm:py-4 lg:py-[24px]'>
								{item.title}
							</p>
							<p className='text-white text-4xl sm:text-5xl lg:text-[58px] font-bold pt-3 sm:pt-4 lg:pt-[24px] border-t border-dashed border-[#FFFFFF1A]'>
								{item.desc}
							</p>
						</div>
					))}
				</div>

				{/* Feedback Marquee */}
				<div className='relative w-full pt-8 lg:pt-12 xl:pt-[32px] overflow-hidden mt-8 lg:mt-12'>
					{/* Left Gradient Overlay */}
					<div
						className='absolute top-0 left-0 w-16 sm:w-24 lg:w-[241px] h-full z-10 pointer-events-none'
						style={{
							background:
								'linear-gradient(90deg, #FFFFFF 0%, rgba(255, 255, 255, 0) 100%)',
						}}
					></div>

					{/* Marquee Section */}
					<section className='marquee'>
						<div className='marquee-wrapper'>
							<div className='marquee-group flex gap-4 sm:gap-6 lg:gap-[24px] animate-marquee'>
								{feedbacks.map(item => (
									<div
										key={item.id}
										className='flex flex-col justify-between py-4 sm:py-5 lg:py-[20px] px-4 sm:px-6 lg:px-[34px] rounded-2xl lg:rounded-[20px] border-[#E2E6F5] border-2 w-80 sm:w-96 lg:max-w-[490px] flex-shrink-0 h-64 sm:h-72 lg:h-[346px] bg-white'
									>
										<div>
											<Image
												src={bookmark}
												alt='bookmark'
												className='w-6 h-6 sm:w-8 sm:h-8'
											/>
											<p className='text-[#364057] text-sm sm:text-base lg:text-[20px] font-semibold leading-5 sm:leading-6 lg:leading-[28px] mt-2 sm:mt-3 lg:mt-4 line-clamp-4'>
												{item.feedback}
											</p>
										</div>
										<div className='flex items-center gap-2 sm:gap-3 mt-4 sm:mt-6'>
											<Image
												src={item.icon}
												alt='avatar'
												className='w-8 h-8 sm:w-10 sm:h-10'
											/>
											<div>
												<p className='text-[#364057] text-base sm:text-[18px] font-semibold'>
													{item.name}
												</p>
												<p className='text-[#697696] text-xs sm:text-[14px] font-normal'>
													{item.position}
												</p>
											</div>
										</div>
									</div>
								))}
							</div>
						</div>
					</section>

					{/* Right Gradient Overlay */}
					<div
						className='absolute top-0 right-0 w-16 sm:w-24 lg:w-[241px] h-full z-10 pointer-events-none'
						style={{
							background:
								'linear-gradient(270deg, #FFFFFF 0%, rgba(255, 255, 255, 0) 100%)',
						}}
					></div>
				</div>
			</div>

			<style jsx>{`
				@keyframes marquee {
					0% {
						transform: translateX(0%);
					}
					100% {
						transform: translateX(-50%);
					}
				}
				.animate-marquee {
					display: flex;
					animation: marquee 60s linear infinite;
				}
				@media (max-width: 1024px) {
					.animate-marquee {
						animation: marquee 40s linear infinite;
					}
				}
				@media (max-width: 640px) {
					.animate-marquee {
						animation: marquee 30s linear infinite;
					}
				}
				.line-clamp-4 {
					display: -webkit-box;
					-webkit-line-clamp: 4;
					-webkit-box-orient: vertical;
					overflow: hidden;
				}
			`}</style>
		</div>
	)
}

export default Opportunities
