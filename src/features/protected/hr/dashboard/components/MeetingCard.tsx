'use client'

import React from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'

interface MeetingCardProps {
	title: string
	role: string
	time: string
	participants: string[]
	bgColor: string
	borderColor: string
}

const MeetingCard: React.FC<MeetingCardProps> = ({
	title,
	role,
	time,
	participants,
	bgColor,
	borderColor,
}) => {
	return (
		<div className='mb-4 relative pl-2'>
			{/* Time Divider */}
			<div className='flex items-center gap-3 mb-5'>
				<p className='text-xs text-slate-500'>{time}</p>
				<div className='flex-1 h-px border-t border-dashed border-slate-200' />
			</div>

			<Card
				className={`rounded-[14px] border-l-[6px] ${bgColor} ${borderColor} shadow-sm`}
			>
				<CardContent className='p-4'>
					<h3 className='font-semibold text-sm text-slate-800 mb-2'>{title}</h3>
					<div className='flex items-center justify-between'>
						<span className='text-xs text-slate-600 px-2 py-[2px] bg-white rounded-md'>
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
							{participants.length > 3 && (
								<span className='text-xs bg-slate-200 text-slate-800 rounded-full w-6 h-6 flex items-center justify-center border-2 border-white'>
									+{participants.length - 3}
								</span>
							)}
						</div>
					</div>
				</CardContent>
			</Card>
		</div>
	)
}

export default MeetingCard
