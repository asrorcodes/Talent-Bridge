'use client'

import React from 'react'
import StatisticCard from './StatisticCard'
import Image from 'next/image'
import { FaChevronCircleRight } from 'react-icons/fa'
import statistic1 from '@/assets/icons/statistic-hr1.png'
import statistic2 from '@/assets/icons/statistic-hr2.png'
import statistic3 from '@/assets/icons/statistic-hr3.png'

const Statistic = () => {
	return (
		<div
			className='w-full flex flex-col lg:flex-row justify-between gap-4 px-5 py-6'
			style={{
				background: 'linear-gradient(271.73deg, #2D8934 0%, #166727 100%)',
			}}
		>
			{/* Cards */}
			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full lg:w-[75%]'>
				<StatisticCard
					icon={statistic1}
					percentage='80.12%'
					percentageColor='text-green-600'
					title='Total Open Jobs'
					value='12,000'
				/>
				<StatisticCard
					icon={statistic2}
					percentage='24.45%'
					percentageColor='text-yellow-500'
					title='Total Active Talent'
					value='30 day'
				/>
				<StatisticCard
					icon={statistic3}
					percentage='12.24%'
					percentageColor='text-green-600'
					title='Attendance'
					value='500'
				/>
			</div>

			{/* CTA Box */}
			<div className='w-full lg:w-[25%] bg-[#07B012] p-5 rounded-xl relative h-[175px] flex flex-col justify-between'>
				<h1 className='text-white font-semibold text-[18px] leading-[24px]'>
					Post a job and find the right talent for your project.
				</h1>
				<button className='flex items-center gap-2 bg-white text-[#07B012] py-2 px-5 rounded-lg self-end hover:bg-[#eafaea] transition'>
					<span className='text-sm font-medium'>Create job</span>
					<FaChevronCircleRight />
				</button>
			</div>
		</div>
	)
}

export default Statistic
