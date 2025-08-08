'use client'

import React from 'react'
import { TalentCard } from '..'
import { FiSearch, FiChevronDown, FiChevronUp } from 'react-icons/fi'

const filterOptions = [
	'Location',
	'Minimum Overlapping Hours',
	'Rate Range',
	'Years of Experience',
]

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
			<div className='w-full p-5 bg-white rounded-2xl shadow-[0px_0px_1px_0px_rgba(28,41,61,0.08)] flex flex-col gap-4'>
				{/* Title */}
				<h2 className='text-slate-800 text-2xl font-bold leading-loose'>
					Search for Talent
				</h2>

				{/* Search bar and button */}
				<div className='flex flex-col sm:flex-row gap-3 w-full'>
					<div className='flex-1 h-12 pl-4 pr-3 py-2 bg-white rounded-xl shadow-[0px_1px_2px_0px_rgba(37,40,45,0.10)] outline outline-1 outline-slate-200 flex items-center gap-2'>
						<FiSearch className='text-slate-400 w-4 h-4' />
						<input
							type='text'
							placeholder='UI UX designer'
							className='flex-1 bg-transparent text-base text-slate-500 placeholder-slate-500 font-normal leading-tight focus:outline-none'
						/>
					</div>
					<button className='px-6 py-3 bg-green-600 text-white text-lg font-medium rounded-xl shadow-[0px_1px_1px_-1px_rgba(0,0,0,0.18),0px_2px_2px_-2px_rgba(0,0,0,0.17),0px_6px_6px_-3px_rgba(0,0,0,0.15),0px_20px_20px_-4px_rgba(0,0,0,0.06)]'>
						Find Talent
					</button>
				</div>

				{/* Filter dropdowns */}
				<div className='grid grid-cols-4 gap-3'>
					{filterOptions.map((label, idx) => (
						<div
							key={idx}
							className='flex items-center justify-between p-3 bg-white rounded-[10px] shadow-[0px_1px_2px_0px_rgba(37,40,45,0.10)] outline outline-1 outline-slate-200'
						>
							<span className='text-slate-500 text-sm font-normal leading-tight'>
								{label}
							</span>
							<FiChevronUp className='w-5 h-5 text-black transform rotate-180' />
						</div>
					))}
				</div>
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
