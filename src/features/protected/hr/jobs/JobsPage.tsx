'use client'

import React from 'react'
import { JobCard } from '../index'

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
]

const JobsPage = () => {
	return (
		<div className='p-6 space-y-6'>
			{/* Header */}
			<div className='space-y-2'>
				<h1 className='text-[24px] font-bold text-[#282F3D]'>Jobs</h1>
			</div>

			{/* Filters */}
			<div className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-4'>
				<input
					type='text'
					placeholder='UI UX designer'
					className='w-full h-12 px-4 py-2 border border-[#E2E6F5] rounded-lg text-sm text-[#344054] placeholder-[#697696] bg-white focus:outline-none focus:ring-2 focus:ring-[#32C949]'
				/>

				{[
					{
						label: 'Create job',
						options: ['New Job', 'Saved Template'],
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
						<option selected>{filter.label}</option>
						{filter.options.map((opt, idx) => (
							<option key={idx} value={opt}>
								{opt}
							</option>
						))}
					</select>
				))}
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
