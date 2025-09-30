'use client'
import React from 'react'
import Image from 'next/image'
import flash from '@/assets/icons/grayFlash.svg'
import talent1 from '@/assets/images/talent1.png'
import talent2 from '@/assets/images/talent2.png'
import checkmark from '@/assets/icons/checkmark.svg'
import grayStar from '@/assets/icons/grayStar.svg'

const Skills: React.FC = () => {
	const talents = [
		talent1,
		talent2,
		talent2,
		talent2,
		talent1,
		talent1,
		talent1,
		talent2,
		talent2,
		talent2,
		talent1,
		talent1,
	]

	return (
		<div className='flex flex-col items-center w-full py-12 md:py-16 lg:py-[111px] bg-[#040C28] relative overflow-hidden px-4 sm:px-6 lg:px-8'>
			<div className='flex flex-col items-center max-w-[1200px] w-full min-[1500px]:max-w-[1440px] relative z-50'>
				{/* Header Section */}
				<div className='py-2 px-3 sm:py-[6px] sm:px-[12px] rounded-full bg-[#F4F6FC] text-[#364057] text-xs sm:text-sm md:text-[14px] font-[500] flex items-center gap-1 sm:gap-[2px]'>
					<Image
						src={flash}
						alt='flash'
						width={14}
						height={14}
						className='w-3 h-3 sm:w-4 sm:h-4'
					/>
					Revolution in Talent bridge
				</div>

				<h2 className='text-white text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-[700] leading-8 sm:leading-10 md:leading-[48px] lg:leading-[56px] pt-4 sm:pt-5 lg:pt-[20px] max-w-full sm:max-w-[500px] md:max-w-[600px] lg:max-w-[700px] text-center'>
					Discover top career opportunities
				</h2>

				<p className='text-[#FFFFFF99] text-sm sm:text-base md:text-lg lg:text-[20px] font-[400] leading-5 sm:leading-6 md:leading-7 lg:leading-[28px] max-w-full sm:max-w-[500px] md:max-w-[600px] text-center pt-3 sm:pt-4 lg:pt-[20px]'>
					Explore roles that match your skills and advance your career today.
				</p>
			</div>

			{/* Marquee Section */}
			<section className='marquee w-full overflow-hidden mt-6 sm:mt-8 lg:mt-[40px]'>
				<style jsx>{`
					@keyframes scroll {
						0% {
							transform: translateX(0);
						}
						100% {
							transform: translateX(calc(-100% - 1rem));
						}
					}

					.marquee-wrapper {
						display: flex;
						width: fit-content;
					}

					.marquee-group {
						display: flex;
						flex-shrink: 0;
						gap: 1rem;
						animation: scroll 60s linear infinite;
					}

					@media (max-width: 640px) {
						.marquee-group {
							animation: scroll 40s linear infinite;
						}
					}
				`}</style>

				<div className='marquee-wrapper'>
					<div className='marquee-group'>
						{talents.map((image, index) => (
							<div
								key={index}
								className='p-3 sm:p-4 lg:p-[17px] bg-white rounded-2xl sm:rounded-[16px] max-w-[250px] sm:max-w-[280px] lg:max-w-[298px] w-full min-h-[350px] sm:min-h-[380px] lg:h-[412px] flex flex-col'
							>
								<div
									className='relative w-full h-48 sm:h-52 lg:h-60 rounded-lg sm:rounded-[10px] overflow-hidden'
									style={{ boxShadow: '0px 0px 0px 1px #CCD2E366 inset' }}
								>
									<Image
										src={image}
										alt='talent'
										className='object-cover'
										fill
										sizes='(max-width: 640px) 250px, (max-width: 1024px) 280px, 298px'
									/>
								</div>

								<div className='pt-2 sm:pt-3 lg:pt-[10px] flex-1'>
									<p className='text-[#282F3D] text-sm sm:text-base lg:text-[16px] leading-5 sm:leading-6 lg:leading-[26px] font-[600] flex items-center gap-1'>
										Maxim Spiridonov
										<Image
											src={checkmark}
											alt='verified'
											width={14}
											height={14}
											className='w-3 h-3 sm:w-4 sm:h-4'
										/>
									</p>
									<p className='text-[#697696] text-xs sm:text-sm lg:text-[14px] font-[400] leading-4 sm:leading-5 lg:leading-[20px] flex items-center gap-1 sm:gap-[6px] pt-2 sm:pt-3 lg:pt-[10px]'>
										<Image
											src={grayStar}
											alt='experience'
											width={14}
											height={14}
											className='w-3 h-3 sm:w-4 sm:h-4'
										/>
										Experience: Over 10 years
									</p>
									<p className='text-[#364057] text-xs sm:text-sm lg:text-[14px] font-[400] leading-4 sm:leading-5 lg:leading-[20px] pt-2 sm:pt-3 lg:pt-[10px] line-clamp-3'>
										Serial entrepreneur, strategist and visionary. Created
										billion-dollar…
									</p>
								</div>
							</div>
						))}
					</div>

					{/* Duplicate for seamless loop */}
					<div className='marquee-group' aria-hidden='true'>
						{talents.map((image, index) => (
							<div
								key={`dup-${index}`}
								className='p-3 sm:p-4 lg:p-[17px] bg-white rounded-2xl sm:rounded-[16px] max-w-[250px] sm:max-w-[280px] lg:max-w-[298px] w-full min-h-[350px] sm:min-h-[380px] lg:h-[412px] flex flex-col'
							>
								<div
									className='relative w-full h-48 sm:h-52 lg:h-60 rounded-lg sm:rounded-[10px] overflow-hidden'
									style={{ boxShadow: '0px 0px 0px 1px #CCD2E366 inset' }}
								>
									<Image
										src={image}
										alt='talent'
										className='object-cover'
										fill
										sizes='(max-width: 640px) 250px, (max-width: 1024px) 280px, 298px'
									/>
								</div>

								<div className='pt-2 sm:pt-3 lg:pt-[10px] flex-1'>
									<p className='text-[#282F3D] text-sm sm:text-base lg:text-[16px] leading-5 sm:leading-6 lg:leading-[26px] font-[600] flex items-center gap-1'>
										Maxim Spiridonov
										<Image
											src={checkmark}
											alt='verified'
											width={14}
											height={14}
											className='w-3 h-3 sm:w-4 sm:h-4'
										/>
									</p>
									<p className='text-[#697696] text-xs sm:text-sm lg:text-[14px] font-[400] leading-4 sm:leading-5 lg:leading-[20px] flex items-center gap-1 sm:gap-[6px] pt-2 sm:pt-3 lg:pt-[10px]'>
										<Image
											src={grayStar}
											alt='experience'
											width={14}
											height={14}
											className='w-3 h-3 sm:w-4 sm:h-4'
										/>
										Experience: Over 10 years
									</p>
									<p className='text-[#364057] text-xs sm:text-sm lg:text-[14px] font-[400] leading-4 sm:leading-5 lg:leading-[20px] pt-2 sm:pt-3 lg:pt-[10px] line-clamp-3'>
										Serial entrepreneur, strategist and visionary. Created
										billion-dollar…
									</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</section>
		</div>
	)
}

export default Skills
