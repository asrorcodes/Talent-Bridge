'use client'
import React from 'react'
import Image from 'next/image'
import icon from '@/assets/icons/achievement-icon.png' // ← bu rasmni o'z joyingizga qo'ying

interface Achievement {
	title: string
	platform: string
	date: string
	link?: string
}

const achievements: Achievement[] = [
	{
		title: 'UX Design by Google',
		platform: 'Coursera',
		date: 'Issued Jun 2023',
		link: '#',
	},
	{
		title: 'UX Design by Google',
		platform: 'Coursera',
		date: 'Issued Jun 2023',
		link: '#',
	},
	{
		title: 'UX Design by Google',
		platform: 'Coursera',
		date: 'Issued Jun 2023',
		link: '#',
	},
	{
		title: 'UX Design by Google',
		platform: 'Coursera',
		date: 'Issued Jun 2023',
		link: '#',
	},
]

const AchievementsTab = () => {
	return (
		<div className='space-y-6'>
			{/* Heading */}
			<div>
				<h3 className='text-[20px] font-bold text-[#282F3D]'>Achievements</h3>
				<p className='text-sm text-[#697696]'>
					View the achievements Akbarali has successfully accomplished.
				</p>
			</div>

			{/* Achievement Items */}
			{achievements.map((item, idx) => (
				<div
					key={idx}
					className='flex justify-between items-center bg-[#fff] px-4 py-3 rounded-md border border-[#E2E6F5] hover:shadow-sm transition'
				>
					<div className='flex flex-col gap-3'>
						{/* Icon */}
						<Image
							src={icon}
							alt='Achievement Icon'
							width={36}
							height={36}
							className='object-contain mt-1'
						/>
						{/* Text */}
						<div>
							<p className='text-[#282F3D] text-[16px] font-semibold leading-none'>
								{item.platform}
							</p>
							<div className='flex items-center gap-1'>
								<p className='text-[#697696] text-[14px] font-normal leading-none mt-1'>
									{item.title}
								</p>
								<p>•</p>
								<p className='text-[#697696] text-[14px] font-normal leading-none mt-1'>
									{item.date}
								</p>
							</div>
						</div>
					</div>

					{/* Link */}
					<a
						href={item.link}
						target='_blank'
						rel='noopener noreferrer'
						className='text-sm text-green-600 font-medium hover:underline focus-visible:outline focus-visible:ring-2 focus-visible:ring-green-500 rounded'
					>
						See Achievement
					</a>
				</div>
			))}
		</div>
	)
}

export default AchievementsTab
