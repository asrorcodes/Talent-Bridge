import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

const AchievementCardSkeleton = () => {
	return (
		<Card className='border border-gray-200 p-4 rounded-xl shadow-sm bg-white'>
			{/* Icon + View */}
			<div className='flex justify-between items-center mb-4'>
				<Skeleton className='w-12 h-12 rounded-md' />
				<Skeleton className='w-9 h-9 rounded-[10px]' />
			</div>

			{/* Title + Actions */}
			<div className='flex justify-between items-center'>
				<div className='space-y-2'>
					<Skeleton className='h-4 w-24' />
					<Skeleton className='h-3 w-32' />
				</div>
				<div className='flex space-x-2'>
					<Skeleton className='w-9 h-9 rounded-[10px]' />
					<Skeleton className='w-9 h-9 rounded-[10px]' />
				</div>
			</div>
		</Card>
	)
}

export default AchievementCardSkeleton
