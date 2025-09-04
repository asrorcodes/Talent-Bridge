'use client'

import React from 'react'
import { TalentCard } from '..'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { FiSearch, FiChevronDown } from 'react-icons/fi'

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

const TalentsPage: React.FC = () => {
	return (
		<>
			<div className='w-full p-5 bg-white rounded-2xl shadow-[0px_0px_1px_0px_#1C293D14] flex flex-col gap-4'>
				{/* Title */}
				<h2 className='text-slate-800 text-2xl font-bold leading-loose'>
					Search for Talent
				</h2>

				{/* Search bar and button */}
				<div className='flex flex-col sm:flex-row gap-3 w-full'>
					<div className='flex-1 flex items-center  bg-white rounded-xl outline outline-1 outline-slate-200 h-12 px-3'>
						<FiSearch className='text-slate-400 w-4 h-4' />
						<Input
							placeholder='UI UX designer'
							className='bg-transparent border-none focus:ring-0 focus:outline-none'
						/>
					</div>
					<Button className='px-6 h-12 bg-[#07B012] hover:bg-green-600 text-white text-lg font-medium rounded-xl'>
						Find Talent
					</Button>
				</div>

				{/* Filter dropdowns */}
				<div className='grid grid-cols-4 gap-3'>
					{filterOptions.map((label, idx) => (
						<Select key={idx}>
							<SelectTrigger className='flex items-center justify-between p-3 bg-white rounded-[10px] outline outline-1 outline-slate-200'>
								<SelectValue placeholder={label} />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value='Option 1'>Option 1</SelectItem>
								<SelectItem value='Option 2'>Option 2</SelectItem>
							</SelectContent>
						</Select>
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
