'use client'
import React from 'react'
import Image from 'next/image'
import flash from '@/assets/icons/grayFlash.svg'
import globe from '@/assets/images/globe.png'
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
		<div className='flex flex-col items-center w-full py-[111px] bg-[#040C28] relative overflow-hidden'>
			<div className='flex flex-col items-center max-w-[1200px] w-full min-[1500px]:max-w-[1440px] relative z-50'>
				<p className='py-[6px] px-[12px] rounded-full bg-[#F4F6FC] text-[#364057] text-[14px] font-[500] flex items-center gap-[2px]'>
					<Image src={flash} alt='flash' width={16} height={16} />
					Revolution in Talent bridge
				</p>

				<h2 className='text-white text-[48px] font-[700] leading-[56px] pt-[20px] max-w-[700px] text-center'>
					Discover top career opportunities
				</h2>

				<p className='text-[#FFFFFF99] text-[20px] font-[400] leading-[28px] max-w-[600px] text-center pt-[20px]'>
					Explore roles that match your skills and advance your career today.
				</p>

				<div className='flex flex-col items-center w-full'>
					<section className='marquee w-full overflow-hidden'>
						<div className='marquee-wrapper'>
							<div className='marquee-group flex gap-[20px] animate-marquee'>
								{talents.map((image, index) => (
									<div
										key={index}
										className='p-[17px] bg-white rounded-[16px] max-w-[298px] w-full h-[412px]'
									>
										<Image
											src={image}
											alt='talent'
											className='rounded-[10px] w-full'
											style={{
												boxShadow: '0px 0px 0px 1px #CCD2E366 inset',
											}}
										/>

										<div className='pt-[10px]'>
											<p className='text-[#282F3D] text-[16px] leading-[26px] font-[600] flex items-center gap-1'>
												Maxim Spiridonov{' '}
												<Image src={checkmark} alt='verified' />
											</p>
											<p className='text-[#697696] text-[14px] font-[400] leading-[20px] flex items-center gap-[6px] pt-[10px]'>
												<Image src={grayStar} alt='experience' />
												Experience: Over 10 years
											</p>
											<p className='text-[#364057] text-[14px] font-[400] leading-[20px] pt-[10px]'>
												Serial entrepreneur, strategist and visionary. Created
												billion-dollar…
											</p>
										</div>
									</div>
								))}
							</div>
						</div>
					</section>

					<button className='mt-[80px] bg-[#EBEFFA] hover:bg-[#d3d8eb] text-[#282F3D] text-[18px] font-[500] py-[12px] px-[24px] rounded-[14px] h-[52px] transition-all'>
						Become a talent
					</button>
				</div>
			</div>

			<Image
				src={globe}
				alt='globe background'
				className='absolute top-0 left-0 w-full h-full object-cover z-0'
			/>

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
					animation: marquee 40s linear infinite;
				}
			`}</style>
		</div>
	)
}

export default Skills
