'use client'

import React from 'react'
import JobCard from './JobCard'

const JobsCard = () => {
	const jobs = [
		{
			title: 'Web Developer',
			date: 'August 25, 2025 2:15 pm',
			description:
				'Tech Solutions Inc. is a certified IT firm that has been tackling unique challenges for major corporations for over a decade.',
			startDate: 'July 26, 2025',
			timezone: '(GMT+5) Asia/Tashkent',
			role: 'Web developer',
			budget: '$8,100.00 to $19,000.00',
		},
		{
			title: 'UI/UX Designer',
			date: 'September 10, 2025 11:30 am',
			description:
				'Innovative Tech Group is a recognized IT company that has been addressing complex problems for large enterprises for more than 10 years.',
			startDate: 'July 26, 2025',
			timezone: '(GMT+5) Asia/Tashkent',
			role: 'UI/UX Designer',
			budget: '$7,000.00 to $15,000.00',
		},
	]

	return (
		<div className='w-full bg-white rounded-2xl p-5 shadow-sm'>
			<div className='flex items-center justify-between'>
				<h2 className='font-bold text-xl text-[#282F3D]'>My Jobs</h2>
				<button className='px-4 py-2 bg-[#F4F6FC] text-sm font-semibold text-[#697696] rounded-lg hover:bg-[#eaeefc] transition'>
					See All
				</button>
			</div>
			<div className='mt-5 space-y-4'>
				{jobs.map((job, index) => (
					<JobCard key={index} {...job} />
				))}
			</div>
		</div>
	)
}

export default JobsCard
