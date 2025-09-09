'use client'

import StatisticCard from './StatisticCard'
import { FaChevronCircleRight } from 'react-icons/fa'
import statistic1 from '@/assets/icons/statistic-talent1.svg'
import statistic2 from '@/assets/icons/statistic-talent2.svg'
import statistic3 from '@/assets/icons/statistic-talent3.svg'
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
					title='Resume views'
					value='124'
				/>
				<StatisticCard
					icon={statistic2}
					percentage='24.45%'
					percentageColor='text-yellow-500'
					title='Reviews and invitations'
					value='3 234'
				/>
				<StatisticCard
					icon={statistic3}
					percentage='12.24%'
					percentageColor='text-green-600'
					title='Applied jobs'
					value='14'
				/>
			</div>

			{/* CTA Box */}
			<div
				className='flex-1 h-[175px] px-5 py-4 relative rounded-2xl flex flex-col justify-between items-end overflow-hidden bg-cover '
				style={{ backgroundImage: `url(${bgStatisticCard.src})` }}
			>
				<div className='text-white text-xl font-semibold'>
					Boost your career by solving Assessments
				</div>
				<button className='px-4 py-3 bg-white rounded-xl shadow-md flex items-center gap-2 text-green-600 text-sm font-semibold'>
					<span>Go to Assessments🚀</span>
					<FaChevronCircleRight />
				</button>
				<div className='w-2 h-32 absolute left-[-4px] top-5 bg-gradient-to-b from-yellow-200 to-lime-700 rounded-md' />
			</div>
		</div>
	)
}

export default Statistic
