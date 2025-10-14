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
			<div className='flex items-center justify-between w-full px-4 sm:px-6 lg:px-8 xl:max-w-[1200px] 2xl:max-w-[1440px] py-12 lg:py-20 relative z-10 flex-col lg:flex-row gap-8 lg:gap-0'>
				{/* Company Info */}
				<div className='text-center lg:text-left w-full lg:w-auto'>
					<h2 className='text-xl sm:text-2xl text-white font-bold'>
						Talent bridge
					</h2>
					<p className='text-[#FFFFFFCC] text-xs sm:text-sm font-normal leading-5 sm:leading-6 pt-3 max-w-xs sm:max-w-md lg:max-w-[259px] mx-auto lg:mx-0'>
						A reliable space where talents find real jobs and HRs connect with
						verified professionals — with no noise, just results.
					</p>
				</div>

				{/* Links Section */}
				<div className='flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-12 lg:gap-6 xl:gap-12 w-full lg:w-auto justify-center lg:justify-end'>
					<div className='text-center sm:text-left w-full sm:w-auto'>
						<h2 className='text-[#FFFFFF99] text-sm font-medium pb-3'>
							Company
						</h2>
						<ul className='space-y-2'>
							{['About', 'Candidates', 'Blog', 'Contact us'].map(item => (
								<li
									key={item}
									className='text-white text-sm font-medium cursor-pointer hover:text-[#697696] transition-all duration-200'
								>
									{item}
								</li>
							))}
						</ul>
					</div>
					<div className='text-center sm:text-left w-full sm:w-auto'>
						<h2 className='text-[#FFFFFF99] text-sm font-medium pb-3'>
							Legacy
						</h2>
						<ul className='space-y-2'>
							{['License', 'Terms of use', 'Privacy and policy'].map(item => (
								<li
									key={item}
									className='text-white text-sm font-medium cursor-pointer hover:text-[#697696] transition-all duration-200'
								>
									{item}
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>

			{/* Bottom section */}
			<div className='flex items-center justify-between w-full px-4 sm:px-6 lg:px-8 xl:max-w-[1200px] 2xl:max-w-[1440px] py-6 lg:py-10 relative z-10 flex-col sm:flex-row gap-4 sm:gap-0'>
				{/* Copyright */}
				<p className='text-[#FFFFFF75] text-sm font-medium order-2 sm:order-1'>
					© 2025 All right reserved.
				</p>

				{/* Social Links */}
				<div className='flex items-center gap-4 order-1 sm:order-2'>
					{[
						{ icon: instagram, alt: 'Instagram' },
						{ icon: telegram, alt: 'Telegram' },
						{ icon: linkedin, alt: 'LinkedIn' },
					].map((social, index) => (
						<a
							key={index}
							href='#'
							className='hover:opacity-80 transition-all duration-200 p-1'
						>
							<Image
								src={social.icon}
								alt={social.alt}
								width={24}
								height={24}
								className='w-6 h-6 sm:w-6 sm:h-6'
							/>
						</a>
					))}
				</div>
			</div>

			{/* Background globe */}
			<Image
				src={globe}
				alt='Background Globe'
				className='absolute bottom-0 w-full h-auto object-cover z-0 max-h-48 sm:max-h-56 lg:max-h-64'
				priority
			/>
		</div>
	)
}

export default Footer
