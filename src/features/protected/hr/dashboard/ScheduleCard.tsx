'use client'
import React from 'react'
import { CalendarDays, ClipboardList } from 'lucide-react'
import Image from 'next/image'
import avatar1 from '@/assets/images/bro.png'
import avatar2 from '@/assets/images/bro.png'
import avatar3 from '@/assets/images/bro.png'
import avatar4 from '@/assets/images/bro.png'
import scheduleArrowLeft from '@/assets/icons/schedule-arrow-left.svg'
import scheduleArrowRight from '@/assets/icons/schedule-arrow-right.svg'

const days = [
	'Wed 06',
	'Thu 07',
	'Fri 08',
	'Sat 09',
	'Sun 10',
	'Mon 11',
	'Tue 12',
]

const MeetingCard = ({
	title,
	role,
	time,
	participants,
	badge,
	bgColor,
	borderColor,
}: {
	title: string
	role: string
	time: string
	participants: string[]
	badge: string
	bgColor: string
	borderColor: string
}) => (
	<div className='mb-4 relative pl-2'>
		<div className='flex items-center gap-3 mb-5'>
			<p className='text-xs text-[#697696]'>{time}</p>
			<div className='w-[314px] h-px border-t border-dashed border-[#E2E6F5] opacity-100' />
		</div>
		<div
			className={`rounded-[14px] p-4 border-l-[6px] ${bgColor} ${borderColor}`}
		>
			<h3 className='font-semibold text-sm text-[#282F3D] mb-2'>{title}</h3>
			<div className='flex items-center justify-between'>
				<span className='text-xs text-[#697696] px-2 py-[2px] bg-white rounded-md'>
					{role}
				</span>
				<div className='flex items-center -space-x-2'>
					{participants.slice(0, 3).map((img, idx) => (
						<Image
							key={idx}
							src={img}
							alt='avatar'
							width={24}
							height={24}
							className='rounded-full border-2 border-white'
						/>
					))}
					<span className='text-xs bg-[#ECECEC] text-[#282F3D] rounded-full w-6 h-6 flex items-center justify-center border-2 border-white'>
						+{participants.length - 3}
					</span>
				</div>
			</div>
		</div>
	</div>
)

const ScheduleCard = () => {
	const avatars = [avatar1.src, avatar2.src, avatar3.src, avatar4.src]

	return (
		<div className='flex flex-col gap-5 max-w-[394px] bg-white rounded-2xl p-5 shadow-[0px_0px_1px_0px_#1C293D14]'>
			{/* Header */}
			<div className='flex items-center justify-between'>
				<h2 className='font-bold text-[20px] text-[#282F3D]'>Your Schedule</h2>
				<button className='px-3 py-2 bg-[#F4F6FC] text-[14px] font-semibold text-[#697696] rounded-[10px]'>
					See All
				</button>
			</div>

			{/* Calendar Navigation */}
			<div className='w-full bg-[#F4F6FC] p-[6px] rounded-[14px]'>
				<div className='flex items-center justify-between '>
					<Image
						src={scheduleArrowLeft}
						alt='image'
						className='cursor-pointer'
					/>
					<p className='font-medium text-[14px] leading-[18px] tracking-[0%] text-center text-[#282F3D]'>
						July , 2025
					</p>
					<Image
						src={scheduleArrowRight}
						alt='image'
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
				badge='+6'
				bgColor='bg-[#FFF9F0]'
				borderColor='border-[#07B012]'
			/>

			<MeetingCard
				title='Meeting with Herry'
				role='Employee'
				time='12:00'
				participants={avatars}
				badge='+9'
				bgColor='bg-[#F3FFF4]'
				borderColor='border-[#07B012]'
			/>
		</div>
	)
}

export default ScheduleCard
