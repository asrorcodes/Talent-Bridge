'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

const ProfileCardSkeleton: React.FC = () => {
	return (
		<div className='sm:min-w-[350px] flex flex-col gap-5'>
			{/* Profile Info Skeleton */}
			<div className='w-full p-6 rounded-xl shadow-sm border border-gray-100 bg-white'>
				<div className='flex items-start justify-between mb-6'>
					<div className='flex items-start flex-wrap gap-4'>
						<Skeleton className='w-14 h-14 rounded-full' />
						<div className='space-y-2'>
							<Skeleton className='w-32 h-5 rounded-md' />
							<Skeleton className='w-24 h-4 rounded-md' />
						</div>
					</div>
					<div className='flex gap-3'>
						<Skeleton className='w-9 h-9 rounded-lg' />
						<Skeleton className='w-9 h-9 rounded-lg' />
					</div>
				</div>

				{/* Medals Skeleton */}
				<div className='flex gap-2'>
					<Skeleton className='w-8 h-8 rounded-full' />
					<Skeleton className='w-8 h-8 rounded-full' />
					<Skeleton className='w-8 h-8 rounded-full' />
				</div>
			</div>

			{/* Achievements Skeleton */}
			<div className='rounded-xl shadow-sm p-6 bg-white'>
				<Skeleton className='w-32 h-6 mb-3' />
				<div className='space-y-3'>
					{[1, 2, 3].map(i => (
						<div
							key={i}
							className='border border-gray-200 p-3 rounded-xl space-y-2'
						>
							<div className='flex justify-between items-center mb-3'>
								<Skeleton className='w-8 h-8 rounded' />
								<Skeleton className='w-8 h-8 rounded-lg' />
							</div>
							<Skeleton className='w-40 h-5' />
							<Skeleton className='w-24 h-4' />
						</div>
					))}
				</div>

				{/* View all */}
				<div className='mt-4 text-center'>
					<Skeleton className='w-20 h-5 mx-auto' />
				</div>
			</div>
		</div>
	)
}

export default ProfileCardSkeleton
