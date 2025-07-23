'use client'

import React from 'react'
import { IoCalendarNumber, IoTime } from 'react-icons/io5'
import { HiOutlineGlobeAlt } from 'react-icons/hi'
import { FaUserTie, FaMoneyBillWave } from 'react-icons/fa'
import { InfoBox } from '../index'

interface JobCardProps {
	id: string
	title: string
	createdBy: string
	createdAt: string
	location: string
	description: string
	startDate: string
	timezone: string
	role: string
	budget: string
	workingHours?: string
}

const JobCard: React.FC<JobCardProps> = ({
	title,
	createdBy,
	createdAt,
	location,
	description,
	startDate,
	timezone,
	role,
	budget,
	workingHours,
}) => {
	return (
		<div className='bg-white rounded-2xl p-5 shadow border border-[#E2E6F5] hover:border-[#32C949] transition'>
			<h3 className='text-lg font-semibold text-[#282F3D]'>{title}</h3>
			<p className='text-sm text-[#697696] mt-1'>
				Created by {createdBy}: {createdAt}
			</p>
			<p className='text-sm font-medium text-[#697696] mt-1'>{location}</p>
			<p className='text-sm text-[#282F3D] mt-4'>{description}</p>

			<div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-6'>
				<InfoBox
					label='Starting date:'
					value={startDate}
					icon={<IoCalendarNumber className='text-xl' />}
				/>
				<InfoBox
					label='Timezone:'
					value={timezone}
					icon={<HiOutlineGlobeAlt className='text-xl' />}
				/>
				<InfoBox
					label='Budget:'
					value={budget}
					icon={<FaMoneyBillWave className='text-xl' />}
				/>
				<InfoBox
					label='Role:'
					value={role}
					icon={<FaUserTie className='text-xl' />}
				/>
				{workingHours && (
					<InfoBox
						label='Working Hours:'
						value={workingHours}
						icon={<IoTime className='text-xl' />}
					/>
				)}
			</div>
		</div>
	)
}

export default JobCard
