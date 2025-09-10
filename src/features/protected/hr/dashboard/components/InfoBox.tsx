'use client'

import React from 'react'
import clsx from 'clsx'
import { Card, CardContent } from '@/components/ui/card'

interface InfoBoxProps {
	label: string
	value: string
	icon: React.ReactNode
	className?: string
}

const InfoBox: React.FC<InfoBoxProps> = ({ label, value, icon, className }) => {
	return (
		<Card
			className={clsx(
				'w-full px-5 py-3 bg-[#07B0120D] border-l-4 border-[#32C949] rounded-xl',
				className
			)}
		>
			<CardContent className='p-0'>
				<p className='text-sm text-[#697696] font-medium'>{label}</p>
				<div className='flex items-center gap-2 mt-2 text-sm text-[#282F3D] font-semibold'>
					{icon} <span>{value}</span>
				</div>
			</CardContent>
		</Card>
	)
}

export default InfoBox
