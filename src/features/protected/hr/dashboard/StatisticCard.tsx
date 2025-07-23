import React from 'react'
import Image, { StaticImageData } from 'next/image'
import { FaCaretUp } from 'react-icons/fa'

interface StatisticCardProps {
	icon: StaticImageData
	percentage: string
	percentageColor: string
	title: string
	value: string
}

const StatisticCard: React.FC<StatisticCardProps> = ({
	icon,
	percentage,
	percentageColor,
	title,
	value,
}) => {
	return (
		<div className='w-full bg-white p-5 rounded-xl h-[175px] flex flex-col justify-between'>
			<div className='flex justify-between items-center'>
				<Image src={icon} alt={title} />
				<span className={`flex items-center gap-1 ${percentageColor}`}>
					<h1 className='text-sm'>{percentage}</h1>
					<FaCaretUp />
				</span>
			</div>
			<div>
				<h2 className='text-gray-500 text-sm mb-2'>{title}</h2>
				<h1 className='text-3xl font-bold'>{value}</h1>
			</div>
		</div>
	)
}

export default StatisticCard
