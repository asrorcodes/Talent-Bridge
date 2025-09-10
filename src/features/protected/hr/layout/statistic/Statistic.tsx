'use client'

import StatisticCard from './StatisticCard'
import { FaChevronCircleRight } from 'react-icons/fa'
import statistic1 from '@/assets/icons/statistic-hr1.svg'
import statistic2 from '@/assets/icons/statistic-hr2.svg'
import statistic3 from '@/assets/icons/statistic-hr3.svg'
import bgStatisticCard from '@/assets/images/bg-statictic-card.png'

const Statistic = () => {
	return (
		<div
			className='w-full flex flex-col lg:flex-row justify-between gap-5 px-10 py-10'
			style={{
				background: 'linear-gradient(271.73deg, #2D8934 0%, #166727 100%)',
			}}
		>
			{/* Cards */}
			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full lg:w-[75%]'>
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
			<div
				className='flex-1 h-[175px] px-5 py-4 relative rounded-2xl flex flex-col justify-between items-end overflow-hidden bg-cover '
				style={{ backgroundImage: `url(${bgStatisticCard.src})` }}
			>
				<div className='text-white text-xl font-semibold'>
					Post a job and find the right talent for your project.
				</div>
				<button className='px-4 py-3 bg-white rounded-xl shadow-md flex items-center gap-2 text-green-600 text-sm font-semibold'>
					<span>Create job</span>
					<FaChevronCircleRight />
				</button>
				<div className='w-2 h-32 absolute left-[-4px] top-5 bg-gradient-to-b from-yellow-200 to-lime-700 rounded-md' />
			</div>
		</div>
	)
}

export default Statistic
