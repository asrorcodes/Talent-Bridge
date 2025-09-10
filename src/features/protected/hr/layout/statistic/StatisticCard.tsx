import Image from 'next/image'
import React from 'react'
import { IoMdArrowDropup } from 'react-icons/io'

interface StatisticCardProps {
	icon: any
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
		<div className='flex-1 px-5 py-4 relative bg-white rounded-xl shadow-sm flex flex-col justify-start items-start gap-4 overflow-hidden'>
			{/* Top Section: Icon + Percentage */}
			<div className='w-full flex justify-between items-center'>
				<div className='w-8 h-8 rounded-md bg-gradient-to-b from-green-500 to-green-600 flex items-center justify-center'>
					<Image src={icon} alt='icon' className='w-5 h-5' />
				</div>
				<div className='px-2 py-0.5 bg-white rounded-full flex justify-center items-center gap-1'>
					<span className={`text-sm font-medium ${percentageColor}`}>
						{percentage}
					</span>
					<IoMdArrowDropup className='text-xl text-[#07B012]' />
				</div>
			</div>

			{/* Title & Value */}
			<div className='flex flex-col gap-2'>
				<div className='text-slate-500 text-xl font-semibold'>{title}</div>
				<div className='text-slate-800 text-4xl font-bold'>{value}</div>
			</div>

			{/* Side vertical bar */}
			<div className='w-2 h-32 absolute left-[-4px] top-5 bg-gradient-to-b from-green-500 to-green-600 rounded-md'></div>
		</div>
	)
}

export default StatisticCard
