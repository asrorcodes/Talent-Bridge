'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FaPlusSquare } from 'react-icons/fa'
import AchievementCard from './AchievementCard'
import {
	useAchievements,
	useCreateAchievement,
	useUpdateAchievement,
} from '../hooks/useAchievements'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { TriangleAlert } from 'lucide-react'
import AchievementCardSkeleton from './AchievementCardSkeleton'
import { useState } from 'react'
import { Achievement } from '../api/achievementsApi'
import AchievementModal from './add-achievments/AchievementModal'

const AchievementsPage = () => {
	const { data: achievements, isLoading, isError } = useAchievements()
	const { mutate: createAchievement, isPending: creating } =
		useCreateAchievement()
	const { mutate: updateAchievement, isPending: updating } =
		useUpdateAchievement()

	// Modal holatlari
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [editData, setEditData] = useState<Achievement | undefined>(undefined)

	const handleAdd = () => {
		setEditData(undefined)
		setIsModalOpen(true)
	}

	const handleEdit = (achievement: Achievement) => {
		setEditData(achievement)
		setIsModalOpen(true)
	}

	return (
		<>
			{/* Header */}
			<Card className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 p-5 rounded-xl'>
				<h2 className='text-lg font-semibold'>Achievements</h2>
				<Button
					className='bg-green-500 hover:bg-green-600 text-white w-full sm:w-auto'
					onClick={handleAdd}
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

				{!isLoading && !isError && achievements?.length === 0 && (
					<div className='text-center py-12 text-gray-500'>
						<p className='text-lg'>No achievements have been added yet.</p>
					</div>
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
								onEdit={() => handleEdit(achieve)}
							/>
						))}
					</div>
				)}
			</div>

			{/* Add/Edit Modal */}
			<AchievementModal
				open={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				initialData={editData}
				onSubmit={formData => {
					if (editData) {
						updateAchievement({ id: editData.id, formData })
					} else {
						createAchievement(formData)
					}
					setIsModalOpen(false)
				}}
				isLoading={creating || updating}
			/>
		</>
	)
}

export default AchievementsPage
