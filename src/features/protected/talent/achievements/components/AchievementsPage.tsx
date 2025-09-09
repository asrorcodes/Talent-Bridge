'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FaPlusSquare } from 'react-icons/fa'

// Icons
import Microsoft from '@/assets/icons/microsoft.png'
import AchievementCard from './add-achievments/AchievementCard'
import { useRouter } from 'next/navigation'

const achievements = [
	{
		id: 1,
		company: 'Microsoft',
		title: 'Excel Data Analyst Expert',
		icon: Microsoft,
	},
	{
		id: 2,
		company: 'Microsoft',
		title: 'Excel Data Analyst Expert',
		icon: Microsoft,
	},
	{
		id: 3,
		company: 'Microsoft',
		title: 'Excel Data Analyst Expert',
		icon: Microsoft,
	},
	{
		id: 4,
		company: 'Microsoft',
		title: 'Excel Data Analyst Expert',
		icon: Microsoft,
	},
]

const AchievementsPage = () => {
	const router = useRouter()
	return (
		<>
			{/* Header */}
			<Card className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 p-5 rounded-xl'>
				<h2 className='text-lg font-semibold'>Achievements</h2>
				<Button
					className='bg-green-500 hover:bg-green-600 text-white w-full sm:w-auto'
					onClick={() => router.push(`/talent/achievements/add-achievments`)}
				>
					<FaPlusSquare className='w-4 h-4 mr-2' /> Add
				</Button>
			</Card>

			{/* Grid */}
			<div className='rounded-xl shadow-[0_0_1px_0_#1C293D14] p-4 sm:p-6 bg-white'>
				<div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
					{achievements.map((achieve, index) => (
						<AchievementCard key={index} {...achieve} />
					))}
				</div>
			</div>
		</>
	)
}

export default AchievementsPage
