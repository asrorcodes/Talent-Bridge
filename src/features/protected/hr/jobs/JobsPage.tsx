'use client'

import React from 'react'
import { JobCard } from '../index'
import { FiSearch, FiChevronDown, FiChevronUp } from 'react-icons/fi'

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
	{
		id: '3',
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
		id: '4',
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
		id: '5',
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

const JobsPage = () => {
	return (
		<div className=''>
			<div className='w-full p-5 bg-white rounded-2xl shadow-[0px_0px_1px_0px_rgba(28,41,61,0.08)] flex flex-col gap-4'>
				{/* Title */}
				<h2 className='text-slate-800 text-2xl font-bold leading-loose'>
					Jobs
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
						Create job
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
