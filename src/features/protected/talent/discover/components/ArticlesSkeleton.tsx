'use client'

import { Skeleton } from '@/components/ui/skeleton'

const ArticlesSkeleton = () => {
	return (
		<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
			{Array.from({ length: 6 }).map((_, i) => (
				<div
					key={i}
					className='rounded-xl border border-gray-200 p-4 space-y-4 shadow-sm'
				>
					<Skeleton className='h-40 w-full rounded-lg' />
					<Skeleton className='h-4 w-3/4' />
					<Skeleton className='h-4 w-1/2' />
					<Skeleton className='h-3 w-1/3' />
				</div>
			))}
		</div>
	)
}

export default ArticlesSkeleton
