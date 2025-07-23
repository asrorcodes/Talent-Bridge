'use client'

import { useParams } from 'next/navigation'
import React from 'react'
import { IoHome, IoCalendarNumber, IoTime } from 'react-icons/io5'
import { MdKeyboardArrowRight } from 'react-icons/md'
import { HiOutlineGlobeAlt } from 'react-icons/hi'
import { FaMoneyBillWave, FaUserTie } from 'react-icons/fa'
import avatar from '@/assets/images/bro.png'
import { AssessmentOptions, InfoBox, RecommendedTalentCard } from '../..'

interface Job {
	title: string
	date: string
	location?: string
	description: string
	startDate: string
	timezone: string
	role: string
	budget: string
	workingHours?: string
}

interface Talent {
	id: string
	name: string
	role: string
	price: string
	avatar: any
	skills: string[]
}

const jobs: Job[] = [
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

const talents: Talent[] = [
	{
		id: '1',
		name: 'Akbarali Khasanov',
		role: 'UI/UX Designer',
		price: '$8,100.00',
		avatar,
		skills: ['UI design', 'UX design', 'Product design'],
	},
	{
		id: '2',
		name: 'Mohira Sattorova',
		role: 'Product Designer',
		price: '$9,000.00',
		avatar,
		skills: ['Interaction design', 'UX research', 'Branding'],
	},
]

const filters = [
	'Location',
	'Minimum Overlapping Hours',
	'Rate Range',
	'Years of Experience',
]

const JobDetailsPage: React.FC = () => {
	const { title } = useParams()
	const decodedTitle = decodeURIComponent(title as string)
	const job = jobs.find(j => j.title === decodedTitle)

	if (!job) {
		return (
			<div className='p-5 text-red-500 font-semibold'>
				Job not found for title: {decodedTitle}
			</div>
		)
	}

	return (
		<div className='space-y-5'>
			{/* Breadcrumb */}
			<div className='flex items-center gap-2 text-sm text-[#99A7C4]'>
				<IoHome />
				<MdKeyboardArrowRight />
				<span className='text-[#07B012] font-semibold'>{decodedTitle}</span>
			</div>
			{/* Job Details */}
			<section className='bg-white rounded-2xl p-5 shadow border border-[#E2E6F5]'>
				<h3 className='text-lg font-semibold text-[#282F3D]'>{job.title}</h3>
				<p className='text-sm text-[#697696] mt-1'>
					Created by you: {job.date}
				</p>
				<p className='text-sm font-medium text-[#697696] mt-4'>
					{job.description}
				</p>

				<div className='grid grid-cols-1 md:grid-cols-3 gap-4 mt-8'>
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
					<InfoBox
						label='Role:'
						value={job.role}
						icon={<FaUserTie className='text-xl' />}
					/>
					{job.workingHours && (
						<InfoBox
							label='Working Hours:'
							value={job.workingHours}
							icon={<IoTime className='text-xl' />}
						/>
					)}
				</div>
			</section>
			{/* Recommended Talents */}
			<section className='bg-white rounded-2xl p-5 shadow border border-[#E2E6F5]'>
				<h2 className='text-lg font-semibold text-[#282F3D]'>
					Recommended Talent
				</h2>
				<p className='text-sm text-[#697696] mt-1'>
					We have {talents.length} recommendations that fit your job
					requirements
				</p>

				{/* Filters */}
				{/* Filters */}
				<div className='flex flex-wrap gap-4 mt-4'>
					{filters.map((filter, index) => (
						<select
							key={index}
							className='px-3.5 py-[14px] text-sm text-[#697696] bg-white border border-[#E2E6F5] rounded-[10px] font-normal leading-[20px] outline-none'
						>
							<option>{filter}</option>
						</select>
					))}
				</div>

				{/* Talents */}
				<div className='mt-4 space-y-4'>
					{talents.map(talent => (
						<RecommendedTalentCard key={talent.id} {...talent} />
					))}
				</div>
			</section>
		</div>
	)
}

export default JobDetailsPage
