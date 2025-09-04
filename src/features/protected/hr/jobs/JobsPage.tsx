'use client'

import React from 'react'
import { JobCard } from '../index'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { FiSearch } from 'react-icons/fi'

const filterOptions = [
	'Location',
	'Minimum Overlapping Hours',
	'Rate Range',
	'Years of Experience',
]

const jobs = [
	{
		id: '1',
		title: 'Product Designer',
		createdBy: 'Alex',
		createdAt: 'October 15, 2025 2:45 pm',
		location: 'Sunnyvale, California',
		description:
			'Tech Innovations Inc. has been at the forefront of solving intricate challenges for major corporations for over a decade. Our expertise lies in delivering tailored IT solutions that drive success.',
		startDate: 'July 26, 2025',
		timezone: '(GMT+5) Asia/Tashkent',
		role: 'Web developer',
		budget: '$8,100.00 to $19,000.00',
	},
	{
		id: '2',
		title: 'Product Designer',
		createdBy: 'Alex',
		createdAt: 'October 15, 2025 2:45 pm',
		location: 'Sunnyvale, California',
		description:
			'Tech Innovations Inc. has been at the forefront of solving intricate challenges for major corporations for over a decade. Our expertise lies in delivering tailored IT solutions that drive success.',
		startDate: 'July 26, 2025',
		timezone: '(GMT+5) Asia/Tashkent',
		role: 'Web developer',
		budget: '$8,100.00 to $19,000.00',
	},
]

const JobsPage: React.FC = () => {
	return (
		<div>
			{/* Header */}
			<div className='w-full p-5 bg-white rounded-2xl shadow-[0px_0px_1px_0px_#1C293D14] flex flex-col gap-4'>
				<h2 className='text-slate-800 text-2xl font-bold leading-loose'>
					Jobs
				</h2>

				{/* Search bar and button */}
				<div className='flex flex-col sm:flex-row gap-3 w-full'>
					<div className='flex-1 flex items-center bg-white rounded-xl outline outline-1 outline-slate-200 h-12 px-3'>
						<FiSearch className='text-slate-400 w-4 h-4' />
						<Input
							placeholder='UI UX designer'
							className='bg-transparent border-none focus:ring-0 focus:outline-none'
						/>
					</div>
					<Button className='px-6 h-12 bg-[#07B012] hover:bg-green-600 text-white text-lg font-medium rounded-xl'>
						Create Job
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

			{/* Job Cards */}
			<div className='grid grid-cols-1 gap-4 mt-4'>
				{jobs.map(job => (
					<JobCard key={job.id} {...job} />
				))}
			</div>
		</div>
	)
}

export default JobsPage
