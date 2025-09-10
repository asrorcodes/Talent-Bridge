'use client'

import React from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import icon from '@/assets/icons/education-icon.png'

interface EducationItem {
	degree: string
	university: string
	period: string
}

const educationData: EducationItem[] = [
	{
		degree: 'Master’s Degree in Data Science',
		university: 'Koç University, Turkey',
		period: 'Sep 2014 - May 2016',
	},
	{
		degree: 'Master’s Degree in Information Security',
		university: 'Bilkent University, Turkey',
		period: 'Feb 2015 - Dec 2017',
	},
	{
		degree: 'Master’s Degree in Artificial Intelligence',
		university: 'Istanbul Technical University, Turkey',
		period: 'Mar 2018 - Aug 2020',
	},
	{
		degree: 'Master’s Degree in Cloud Infrastructure',
		university: 'Sabancı University, Turkey',
		period: 'Jul 2016 - Dec 2018',
	},
]

const EducationTab = () => {
	return (
		<div className='space-y-6'>
			{/* Heading */}
			<div>
				<h3 className='text-[20px] font-bold text-[#282F3D]'>Education</h3>
				<p className='text-sm text-[#697696]'>
					View the educational background Akbarali has completed.
				</p>
			</div>

			{/* Education Items */}
			<div className='space-y-4'>
				{educationData.map((edu, idx) => (
					<Card
						key={idx}
						className='flex gap-3 items-start px-4 py-3 rounded-md border border-[#E2E6F5] hover:shadow-sm transition'
					>
						<CardContent className='flex flex-col gap-3 p-0'>
							<Image
								src={icon}
								alt='Education Icon'
								width={36}
								height={36}
								className='object-contain mt-1'
							/>
							<div>
								<p className='text-[#282F3D] text-[16px] font-semibold leading-none'>
									{edu.degree}
								</p>
								<div className='flex gap-1 items-center'>
									<p className='text-[#344054] text-[14px] font-normal leading-none mt-1'>
										{edu.university}
									</p>
									<p>•</p>
									<p className='text-[#697696] text-[14px] font-normal leading-none mt-1'>
										{edu.period}
									</p>
								</div>
							</div>
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	)
}

export default EducationTab
