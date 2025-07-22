'use client'

import { useParams } from 'next/navigation'
import React from 'react'
import { InfoBox, RecommendedTalentCard } from '../..'
import { IoHome, IoCalendarNumber, IoTime } from 'react-icons/io5'
import { MdKeyboardArrowRight } from 'react-icons/md'
import { HiOutlineGlobeAlt } from 'react-icons/hi'
import { FaMoneyBillWave, FaUserTie } from 'react-icons/fa'
import avatar from '@/assets/images/bro.png'

const JobDetailsPage = () => {
	const { title } = useParams()
	const decodedTitle = decodeURIComponent(title as string)

	const jobs = [
		{
			title: 'Web Developer',
			date: 'July 18, 2025 10:03 am',
			location: 'Cupertino, California',
			description:
				'Independent Project Expertise (NEP) is an accredited IT company that has been solving atypical tasks for large businesses for over 10 years.',
			startDate: 'July 26, 2025',
			timezone: '(GMT+5) Asia/Tashkent',
			role: 'Web Developer',
			budget: '$8,100.00 to $19,000.00',
			workingHours: 'Full-Time (40hr/week)',
		},
		{
			title: 'UI/UX Designer',
			date: 'September 10, 2025 11:30 am',
			description:
				'Independent Project Expertise (NEP) is an accredited IT company that has been solving atypical tasks for large businesses for over 10 years.',
			startDate: 'August 1, 2025',
			timezone: '(GMT+5) Asia/Tashkent',
			role: 'UI/UX Designer',
			budget: '$7,000.00 to $15,000.00',
		},
	]

	const job = jobs.find(j => j.title === decodedTitle)

	if (!job) {
		return (
			<div className='p-5 text-red-500 font-semibold'>
				Job not found for title: {decodedTitle}
			</div>
		)
	}

	const filters = [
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
			avatar: avatar,
			skills: ['UI design', 'UX design', 'Product design'],
		},
		{
			id: '2',
			name: 'Mohira Sattorova',
			role: 'Product Designer',
			price: '$9,000.00',
			avatar: avatar,
			skills: ['Interaction design', 'UX research', 'Branding'],
		},
	]

	return (
		<div className='p-5'>
			{/* Breadcrumb */}
			<div className='flex items-center gap-3'>
				<IoHome className='w-5 h-5 text-[#99A7C4]' />
				<MdKeyboardArrowRight className='w-4 h-4 text-[#D0D5DD]' />
				<h3 className='font-semibold text-sm text-[#07B012]'>{job.title}</h3>
			</div>

			{/* Job Details */}
			<div className='w-full bg-white rounded-2xl p-5 shadow mt-5 border border-[#E2E6F5]'>
				<h3 className='font-semibold text-lg text-[#282F3D]'>{job.title}</h3>
				<p className='text-sm text-[#697696] mt-1'>
					Created by you: {job.date}
				</p>
				<p className='text-sm font-medium text-[#697696] mt-4'>
					{job.description}
				</p>

				<div className='grid grid-cols-1 md:grid-cols-3 gap-4 mt-8'>
					{/* 1-qator: har biri 1/3 */}
					<InfoBox
						label='Starting date:'
						value={job.startDate}
						icon={<IoCalendarNumber className='text-xl' />}
					/>
					<InfoBox
						label='Timezone:'
						value={job.timezone}
						icon={<HiOutlineGlobeAlt className='text-xl' />}
					/>
					<InfoBox
						label='Budget:'
						value={job.budget}
						icon={<FaMoneyBillWave className='text-xl' />}
					/>

					{/* 2-qator: har biri 1/2, ya’ni col-span-3 / 2 = 1.5 (yaqinlashamiz bilan) */}
					<div className='md:col-span-3 flex gap-4'>
						<div className='w-full md:w-1/2'>
							<InfoBox
								label='Role:'
								value={job.role}
								icon={<FaUserTie className='text-xl' />}
							/>
						</div>
						{job.workingHours && (
							<div className='w-full md:w-1/2'>
								<InfoBox
									label='Working Hours:'
									value={job.workingHours}
									icon={<IoTime className='text-xl' />}
								/>
							</div>
						)}
					</div>
				</div>
			</div>

			{/* Recommended Talent */}
			<div className='w-full bg-white rounded-2xl p-5 shadow mt-5 border border-[#E2E6F5]'>
				<h2 className='text-[#282F3D] text-lg font-semibold'>
					Recommended Talent
				</h2>
				<p className='text-[#697696] text-sm mt-1'>
					We have 2 recommendations that fit your job requirements
				</p>

				<div className='flex flex-wrap gap-4 mt-4'>
					{filters.map((filter, i) => (
						<select
							key={i}
							className='border border-[#D0D5DD] rounded-lg px-4 py-2 text-sm text-[#344054] bg-white'
						>
							<option>{filter}</option>
						</select>
					))}
				</div>

				{talents.map(talent => (
					<RecommendedTalentCard key={talent.id} {...talent} />
				))}
			</div>
		</div>
	)
}

export default JobDetailsPage
