'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FaPlusSquare } from 'react-icons/fa'
import AchievementCard from './add-achievments/AchievementCard'
import { useRouter } from 'next/navigation'
import { useAchievements } from '../hooks/useAchievements'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { TriangleAlert } from 'lucide-react'
import AchievementCardSkeleton from './AchievementCardSkeleton'

const AchievementsPage = () => {
	const router = useRouter()
	const { data: achievements, isLoading, isError } = useAchievements()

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
				{isLoading && (
					<div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
						{[...Array(4)].map((_, i) => (
							<AchievementCardSkeleton key={i} />
						))}
					</div>
				)}

				{isError && (
					<Alert variant='destructive' className='mb-4'>
						<TriangleAlert className='h-4 w-4' />
						<AlertTitle>Error</AlertTitle>
						<AlertDescription>
							Failed to load achievements. Please try again.
						</AlertDescription>
					</Alert>
				)}

				{!isLoading && !isError && (
					<div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
						{achievements?.map(achieve => (
							<AchievementCard
								key={achieve.id}
								id={achieve.id}
								company={achieve.company.name}
								title={achieve.certificateName}
								icon={achieve.company.logoUrl}
							/>
						))}
					</div>
				)}
			</div>
		</>
	)
}

export default AchievementsPage
