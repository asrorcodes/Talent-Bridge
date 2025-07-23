'use client'

import React from 'react'
import { TalentCard } from '..'

const talents = [
	{
		id: '1',
		name: 'Akbarali Khasanov',
		role: 'UI/UX Designer',
		price: '$8,100.00',
		avatar: '/avatars/akbarali.png',
		skills: [
			'UI design',
			'UX design',
			'Product design',
			'Interaction design',
			'Visual design',
		],
	},
	{
		id: '2',
		name: 'Dilshod Alimov',
		role: 'Frontend Developer',
		price: '$6,500.00',
		avatar: '/avatars/dilshod.png',
		skills: ['React', 'Next.js', 'JavaScript', 'Redux', 'TypeScript'],
	},
	{
		id: '3',
		name: 'Zarina Karimova',
		role: 'Product Designer',
		price: '$7,200.00',
		avatar: '/avatars/zarina.png',
		skills: ['Figma', 'User Research', 'UI Systems', 'Wireframing', 'Branding'],
	},
]

const TalentsPage = () => {
	return (
		<>
			{/* Header */}
			<div className='space-y-2'>
				<h1 className='text-[24px] font-bold text-[#282F3D]'>
					Search for Talent
				</h1>
			</div>

			{/* Filters */}
			<div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-4'>
				{/* Input - Search */}
				<input
					type='text'
					placeholder='UI UX designer'
					className='w-full h-12 px-4 py-2 border border-[#E2E6F5] rounded-lg text-sm text-[#344054] placeholder-[#697696] bg-white focus:outline-none focus:ring-2 focus:ring-[#32C949]'
				/>

				{/* Selects */}
				{[
					{
						label: 'Find Talent',
						options: [
							'Frontend Developer',
							'Backend Developer',
							'UI/UX Designer',
						],
					},
					{
						label: 'Location',
						options: ['Uzbekistan', 'USA', 'Germany', 'Remote'],
					},
					{
						label: 'Minimum Overlapping Hours',
						options: ['2+', '4+', '6+', '8+'],
					},
					{
						label: 'Rate Range',
						options: ['$1000 - $3000', '$3000 - $6000', '$6000+'],
					},
					{
						label: 'Years of Experience',
						options: ['1 year', '2 years', '3+ years'],
					},
				].map((filter, index) => (
					<select
						key={index}
						className='w-full h-12 px-4 py-2 border border-[#E2E6F5] rounded-lg text-sm text-[#344054] bg-white focus:outline-none focus:ring-2 focus:ring-[#32C949]'
					>
						<option disabled selected>
							{filter.label}
						</option>
						{filter.options.map((opt, idx) => (
							<option key={idx} value={opt}>
								{opt}
							</option>
						))}
					</select>
				))}
			</div>

			{/* Talent Cards */}
			<div className='grid grid-cols-1'>
				{talents.map(talent => (
					<TalentCard key={talent.id} {...talent} />
				))}
			</div>
		</>
	)
}

export default TalentsPage
