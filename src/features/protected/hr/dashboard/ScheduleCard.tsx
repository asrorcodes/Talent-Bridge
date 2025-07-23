'use client'

import React from 'react'
import Image from 'next/image'
import { CalendarDays, ClipboardList } from 'lucide-react'
import scheduleArrowLeft from '@/assets/icons/schedule-arrow-left.svg'
import scheduleArrowRight from '@/assets/icons/schedule-arrow-right.svg'
import MeetingCard from './MeetingCard'
import { avatars, days } from './scheduleData'

const ScheduleCard = () => {
	return (
		<div className='flex flex-col gap-5 w-full max-w-[394px] bg-white rounded-2xl p-5 shadow-sm'>
			{/* Header */}
			<div className='flex items-center justify-between'>
				<h2 className='font-bold text-xl text-[#282F3D]'>Your Schedule</h2>
				<button className='px-3 py-2 bg-[#F4F6FC] text-sm font-semibold text-[#697696] rounded-lg hover:bg-[#eaeefc]'>
					See All
				</button>
			</div>

			{/* Calendar Navigation */}
			<div className='w-full bg-[#F4F6FC] p-2 rounded-[14px]'>
				<div className='flex items-center justify-between'>
					<Image
						src={scheduleArrowLeft}
						alt='Previous'
						className='cursor-pointer'
					/>
					<p className='font-medium text-sm text-[#282F3D]'>July, 2025</p>
					<Image
						src={scheduleArrowRight}
						alt='Next'
						className='cursor-pointer'
					/>
				</div>
			</div>

			{/* Days */}
			<div className='grid grid-cols-7 gap-2 text-center'>
				{days.map((day, i) => (
					<div
						key={i}
						className={`text-xs p-2 rounded-xl font-medium cursor-pointer ${
							day.includes('09') ? 'bg-[#22C55E] text-white' : 'text-[#697696]'
						}`}
					>
						{day}
					</div>
				))}
			</div>

			{/* Tabs */}
			<div className='flex items-center justify-between bg-[#F4F6FC] p-1 rounded-xl'>
				<button className='flex items-center gap-2 px-10 py-2 bg-white rounded-xl shadow text-sm font-medium text-[#282F3D]'>
					<CalendarDays size={16} /> Meetings
				</button>
				<button className='flex items-center gap-2 px-10 py-2 text-sm font-medium text-[#697696]'>
					<ClipboardList size={16} /> Task
				</button>
			</div>

			{/* Meetings */}
			<MeetingCard
				title='Meeting with John'
				role='Project Manager'
				time='10:00'
				participants={avatars}
				bgColor='bg-[#FFF9F0]'
				borderColor='border-[#07B012]'
			/>

			<MeetingCard
				title='Meeting with Herry'
				role='Employee'
				time='12:00'
				participants={avatars}
				bgColor='bg-[#F3FFF4]'
				borderColor='border-[#07B012]'
			/>
		</div>
	)
}

export default ScheduleCard
