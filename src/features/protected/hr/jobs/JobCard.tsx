'use client'

import React from 'react'
import { IoCalendarNumber, IoTime } from 'react-icons/io5'
import { HiOutlineGlobeAlt } from 'react-icons/hi'
import { FaUserTie } from 'react-icons/fa'
import { FiTrash2 } from 'react-icons/fi'
import { CiEdit } from 'react-icons/ci'
import { InfoBox } from '../index'
import { Card, CardContent } from '@/components/ui/card'
import { FaMoneyBills } from 'react-icons/fa6'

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
	onEdit?: () => void
	onDelete?: () => void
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
	onEdit,
	onDelete,
}) => {
	// InfoBox array
	const infoData = [
		{
			label: 'Starting date:',
			value: startDate,
			icon: <IoCalendarNumber className='text-xl' />,
		},
		{
			label: 'Timezone:',
			value: timezone,
			icon: <HiOutlineGlobeAlt className='text-xl' />,
		},
		{
			label: 'Budget:',
			value: budget,
			icon: <FaMoneyBills className='text-xl' />,
		},
		{
			label: 'Role:',
			value: role,
			icon: <FaUserTie className='text-xl' />,
		},
	]

	if (workingHours) {
		infoData.push({
			label: 'Working Hours:',
			value: workingHours,
			icon: <IoTime className='text-xl' />,
		})
	}

	return (
		<Card className='bg-white rounded-2xl p-5 border border-[#E2E6F5] relative shadow-[0_0_1px_0_#1C293D14]'>
			{/* Edit & Delete Buttons */}
			<div className='absolute top-4 right-4 flex gap-2'>
				<button
					onClick={onEdit}
					className='p-2 rounded-[10px] bg-[#EBEFFA]'
					title='Edit'
				>
					<CiEdit className='text-[#99A7C4] text-xl' />
				</button>
				<button
					onClick={onDelete}
					className='p-2 rounded-[10px] bg-[#E800001A]'
					title='Delete'
				>
					<FiTrash2 className='text-[#E80000] text-xl' />
				</button>
			</div>

			<CardContent className='p-0'>
				<h3 className='text-lg font-semibold text-[#282F3D]'>{title}</h3>
				<p className='text-sm text-[#697696] mt-1'>
					Created by {createdBy}: {createdAt}
				</p>
				<p className='text-sm text-[#282F3D] mt-4'>{description}</p>

				<div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-6'>
					{infoData.map((info, index) => (
						<InfoBox
							key={index}
							label={info.label}
							value={info.value}
							icon={info.icon}
						/>
					))}
				</div>
			</CardContent>
		</Card>
	)
}

export default JobCard
