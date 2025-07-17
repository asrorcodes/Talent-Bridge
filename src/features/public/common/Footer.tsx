'use client'

import React from 'react'
import Image from 'next/image'
import instagram from '@/assets/icons/footerInstagram.svg'
import telegram from '@/assets/icons/footerTelegram.svg'
import linkedin from '@/assets/icons/footerLinkedin.svg'
import globe from '@/assets/images/footerGlobe.png'

const Footer: React.FC = () => {
	return (
		<div className='flex flex-col items-center w-full bg-[#040C28] relative'>
			{/* Top section */}
			<div className='flex items-center justify-between max-w-[1200px] w-full min-[1500px]:max-w-[1440px] py-[80px] relative z-10 max-sm:flex-col max-sm:items-start max-sm:gap-10'>
				<div>
					<h2 className='text-[22px] text-white font-[700]'>Talent bridge</h2>
					<p className='text-[#FFFFFFCC] text-[12px] font-[400] leading-[16px] pt-[12px] max-w-[259px]'>
						A reliable space where talents find real jobs and HRs connect with
						verified professionals — with no noise, just results.
					</p>
				</div>

				<div className='flex items-start gap-[24px] w-fit max-sm:flex-col'>
					<div className='w-[180px]'>
						<h2 className='text-[#FFFFFF99] text-[14px] font-[500] pb-2'>
							Company
						</h2>
						<ul className='space-y-[8px]'>
							<li className='text-white text-[14px] font-[500] cursor-pointer hover:text-[#697696] transition-all duration-200'>
								About
							</li>
							<li className='text-white text-[14px] font-[500] cursor-pointer hover:text-[#697696] transition-all duration-200'>
								Candidates
							</li>
							<li className='text-white text-[14px] font-[500] cursor-pointer hover:text-[#697696] transition-all duration-200'>
								Blog
							</li>
							<li className='text-white text-[14px] font-[500] cursor-pointer hover:text-[#697696] transition-all duration-200'>
								Contact us
							</li>
						</ul>
					</div>
					<div className='w-[180px]'>
						<h2 className='text-[#FFFFFF99] text-[14px] font-[500] pb-2'>
							Legacy
						</h2>
						<ul className='space-y-[8px]'>
							<li className='text-white text-[14px] font-[500] cursor-pointer hover:text-[#697696] transition-all duration-200'>
								License
							</li>
							<li className='text-white text-[14px] font-[500] cursor-pointer hover:text-[#697696] transition-all duration-200'>
								Terms of use
							</li>
							<li className='text-white text-[14px] font-[500] cursor-pointer hover:text-[#697696] transition-all duration-200'>
								Privacy and policy
							</li>
						</ul>
					</div>
				</div>
			</div>

			{/* Bottom section */}
			<div className='flex items-center justify-between max-w-[1200px] w-full min-[1500px]:max-w-[1440px] py-[40px] relative z-10 max-sm:flex-col max-sm:gap-4'>
				<p className='text-[#FFFFFF75] text-[14px] font-[500]'>
					© 2025 All right reserved.
				</p>
				<div className='flex items-center gap-[16px]'>
					<a href='#' className='hover:opacity-80 transition-all duration-200'>
						<Image src={instagram} alt='Instagram' width={24} height={24} />
					</a>
					<a href='#' className='hover:opacity-80 transition-all duration-200'>
						<Image src={telegram} alt='Telegram' width={24} height={24} />
					</a>
					<a href='#' className='hover:opacity-80 transition-all duration-200'>
						<Image src={linkedin} alt='LinkedIn' width={24} height={24} />
					</a>
				</div>
			</div>

			{/* Background globe */}
			<Image
				src={globe}
				alt='Background Globe'
				className='absolute bottom-0 w-full h-auto object-cover z-0'
			/>
		</div>
	)
}

export default Footer
