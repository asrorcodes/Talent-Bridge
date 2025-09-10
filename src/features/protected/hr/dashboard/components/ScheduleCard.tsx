'use client'

import React from 'react'
import Image from 'next/image'
import { CalendarDays } from 'lucide-react'
import { FaTasks } from 'react-icons/fa'

import scheduleArrowLeft from '@/assets/icons/schedule-arrow-left.svg'
import scheduleArrowRight from '@/assets/icons/schedule-arrow-right.svg'

import MeetingCard from './MeetingCard'
import { avatars, days } from './scheduleData'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const ScheduleCard: React.FC = () => {
	return (
		<Card className='w-full max-w-[394px] rounded-2xl shadow-sm'>
			<CardContent className='p-5 flex flex-col gap-5'>
				{/* Header */}
				<div className='flex items-center justify-between'>
					<h2 className='font-bold text-xl text-slate-800'>Your Schedule</h2>
					<Button
						variant='outline'
						size='sm'
						className='text-slate-500 bg-[#F4F6FC] rounded-[10px]'
					>
						See All
					</Button>
				</div>

				{/* Calendar Navigation */}
				<div className='w-full bg-slate-100 p-2 rounded-[14px]'>
					<div className='flex items-center justify-between'>
						<Image
							src={scheduleArrowLeft}
							alt='Previous'
							className='cursor-pointer'
							width={24}
							height={24}
						/>
						<p className='font-medium text-sm text-slate-800'>July, 2025</p>
						<Image
							src={scheduleArrowRight}
							alt='Next'
							className='cursor-pointer'
							width={24}
							height={24}
						/>
					</div>
				</div>

				{/* Days */}
				<div className='grid grid-cols-7 gap-2 text-center'>
					{days.map((day, i) => (
						<div
							key={i}
							className={`text-xs p-2 rounded-xl font-medium cursor-pointer ${
								day.includes('09')
									? 'bg-green-500 text-white'
									: 'text-slate-500'
							}`}
						>
							{day}
						</div>
					))}
				</div>

				{/* Tabs */}
				<div className='flex items-center justify-between bg-slate-100 p-2 rounded-xl'>
					<Button
						variant='ghost'
						className='flex items-center h-8 gap-2 px-10 py-2 text-sm font-medium bg-white'
					>
						Meetings <CalendarDays size={16} />
					</Button>
					<Button
						variant='ghost'
						className='flex items-center h-8 gap-2 px-10 py-2 text-sm font-medium text-slate-500'
					>
						Task <FaTasks size={16} />
					</Button>
				</div>

				{/* Meetings */}
				<MeetingCard
					title='Meeting with John'
					role='Project Manager'
					time='10:00'
					participants={avatars}
					bgColor='bg-[#FFF9F0]'
					borderColor='border-green-600'
				/>
				<MeetingCard
					title='Meeting with Herry'
					role='Employee'
					time='12:00'
					participants={avatars}
					bgColor='bg-[#F3FFF4]'
					borderColor='border-green-600'
				/>
			</CardContent>
		</Card>
	)
}

export default ScheduleCard
