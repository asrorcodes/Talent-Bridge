'use client'
import React from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import icon from '@/assets/icons/achievement-icon.png'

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
			<div className='space-y-4'>
				{achievements.map((item, idx) => (
					<Card
						key={idx}
						className='flex justify-between items-center px-4 py-3 rounded-md border border-[#E2E6F5] hover:shadow-sm transition'
					>
						<CardContent className='flex flex-col gap-3 p-0'>
							<div className='flex gap-3'>
								{/* Icon */}
								<Image
									src={icon}
									alt='Achievement Icon'
									width={36}
									height={36}
									className='object-contain mt-1'
								/>

								{/* Text */}
								<div className='flex flex-col'>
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
						</CardContent>

						{/* Link */}
						<Button
							asChild
							variant='link'
							className='text-sm text-green-600 font-medium hover:underline focus-visible:outline focus-visible:ring-2 focus-visible:ring-green-500 rounded'
						>
							<a href={item.link} target='_blank' rel='noopener noreferrer'>
								See Achievement
							</a>
						</Button>
					</Card>
				))}
			</div>
		</div>
	)
}

export default AchievementsTab
